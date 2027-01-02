from datetime import datetime, timedelta, timezone

from app.core.config import settings
from app.core.security import hash_password, verify_password
from app.db.models import (
    Role,
    StudentProfile,
    User,
)


def auth_header(token: str) -> dict[str, str]:
    return {"Authorization": f"Bearer {token}"}


def add_user(db, email: str, role: Role) -> User:
    user = User(email=email, password_hash=hash_password("StrongPassword!123"), role=role)
    db.add(user)
    db.flush()
    return user


def login(client, db, email: str, role: Role) -> tuple[User, dict[str, str]]:
    user = add_user(db, email, role)
    db.commit()
    response = client.post("/api/v1/auth/login", json={"email": email, "password": "StrongPassword!123"})
    assert response.status_code == 200
    token = response.json()["access_token"]
    return user, auth_header(token)


def test_password_hashing_never_verifies_plaintext_as_a_hash():
    digest = hash_password("StrongPassword!123")
    assert digest != "StrongPassword!123"
    assert verify_password("StrongPassword!123", digest)
    assert not verify_password("WrongPassword!123", digest)


def test_login_rejects_invalid_credentials(client):
    response = client.post("/api/v1/auth/login", json={"email": "missing@example.com", "password": "StrongPassword!123"})
    assert response.status_code == 401
    assert "missing" not in response.text.lower()


def test_login_returns_short_lived_token_and_server_user(client, db):
    user = add_user(db, "student@example.com", Role.STUDENT)
    db.commit()

    response = client.post(
        "/api/v1/auth/login",
        json={"email": "student@example.com", "password": "StrongPassword!123"},
    )

    assert response.status_code == 200
    token_response = response.json()
    assert token_response["token_type"] == "bearer"
    assert token_response["expires_in"] == settings.access_token_minutes * 60

    user.role = Role.UNIVERSITY_SUPERVISOR
    db.commit()
    current_user = client.get(
        "/api/v1/auth/me",
        headers=auth_header(token_response["access_token"]),
    )

    assert current_user.status_code == 200
    assert current_user.json() == {
        "id": user.id,
        "email": "student@example.com",
        "role": Role.UNIVERSITY_SUPERVISOR.value,
        "is_active": True,
    }


def test_current_user_requires_valid_token(client):
    assert client.get("/api/v1/auth/me").status_code == 401
    assert client.get(
        "/api/v1/auth/me",
        headers=auth_header("not-a-valid-token"),
    ).status_code == 401


def test_role_and_resource_owner_enforcement(client, db):
    student, student_headers = login(client, db, "student@example.com", Role.STUDENT)
    db.add(StudentProfile(user_id=student.id, full_name="Synthetic Student",
                          student_number="UG-TEST-001", programme="Computer Science"))
    db.commit()

    response = client.post("/api/v1/companies", headers=student_headers,
                           json={"name": "Forbidden Company"})
    assert response.status_code == 403

    admin, admin_headers = login(client, db, "admin@example.com", Role.UNIVERSITY_ADMINISTRATOR)
    response = client.post("/api/v1/reports", headers=admin_headers,
                           json={"title": "Forbidden report", "content": "Administrators must not create reports."})
    assert response.status_code == 403


def test_company_opportunity_application_interview_and_placement_workflow(client, db):
    admin, admin_headers = login(client, db, "admin@example.com", Role.UNIVERSITY_ADMINISTRATOR)
    supervisor, supervisor_headers = login(client, db, "supervisor@example.com", Role.UNIVERSITY_SUPERVISOR)
    company_user, company_headers = login(client, db, "company@example.com", Role.COMPANY_REPRESENTATIVE)

    student, student_headers = login(client, db, "student@example.com", Role.STUDENT)
    db.add(StudentProfile(user_id=student.id, full_name="Synthetic Student",
                          student_number="UG-TEST-002", programme="Computer Science"))
    db.commit()

    created = client.post("/api/v1/companies", headers=company_headers,
                          json={"name": "Synthetic Partner", "registration_number": "TEST-001"})
    assert created.status_code == 201
    company_id = created.json()["id"]

    blocked = client.post("/api/v1/opportunities", headers=company_headers, json={
        "title": "Software Intern",
        "description": "A synthetic software internship.",
        "location": "Accra",
        "duration_months": 3,
        "application_deadline": (datetime.now(timezone.utc) + timedelta(days=30)).isoformat(),
    })
    assert blocked.status_code == 403

    approved = client.post(f"/api/v1/companies/{company_id}/decision", headers=supervisor_headers,
                           json={"decision": "approved"})
    assert approved.status_code == 200

    opportunity = client.post("/api/v1/opportunities", headers=company_headers, json={
        "title": "Software Intern",
        "description": "A synthetic software internship.",
        "location": "Accra",
        "duration_months": 3,
        "application_deadline": (datetime.now(timezone.utc) + timedelta(days=30)).isoformat(),
    })
    assert opportunity.status_code == 201
    opportunity_id = opportunity.json()["id"]
    published = client.patch(f"/api/v1/opportunities/{opportunity_id}", headers=company_headers,
                             json={"status": "published"})
    assert published.status_code == 200

    application = client.post("/api/v1/applications", headers=student_headers,
                              json={"opportunity_id": opportunity_id, "cover_note": "Synthetic application"})
    assert application.status_code == 201
    application_id = application.json()["id"]

    duplicate = client.post("/api/v1/applications", headers=student_headers,
                            json={"opportunity_id": opportunity_id})
    assert duplicate.status_code == 409

    accepted = client.post(f"/api/v1/applications/{application_id}/decision", headers=company_headers,
                           json={"decision": "accepted"})
    assert accepted.status_code == 200

    interview = client.post(f"/api/v1/applications/{application_id}/interview", headers=company_headers, json={
        "scheduled_at": (datetime.now(timezone.utc) + timedelta(days=7)).isoformat(),
        "location": "Synthetic interview room",
    })
    assert interview.status_code == 201
    interview_id = interview.json()["id"]

    passed = client.post(f"/api/v1/interviews/{interview_id}/outcome", headers=company_headers,
                         json={"outcome": "passed"})
    assert passed.status_code == 200

    placement = client.post("/api/v1/placements", headers=company_headers, json={
        "application_id": application_id,
        "start_date": (datetime.now(timezone.utc) + timedelta(days=14)).isoformat(),
        "end_date": (datetime.now(timezone.utc) + timedelta(days=105)).isoformat(),
    })
    assert placement.status_code == 201

    duplicate_placement = client.post("/api/v1/placements", headers=company_headers, json={
        "application_id": application_id,
        "start_date": (datetime.now(timezone.utc) + timedelta(days=14)).isoformat(),
        "end_date": (datetime.now(timezone.utc) + timedelta(days=105)).isoformat(),
    })
    assert duplicate_placement.status_code == 409

    supervisor_placement = client.post("/api/v1/placements", headers=supervisor_headers, json={
        "application_id": application_id,
        "start_date": (datetime.now(timezone.utc) + timedelta(days=14)).isoformat(),
        "end_date": (datetime.now(timezone.utc) + timedelta(days=105)).isoformat(),
    })
    assert supervisor_placement.status_code == 403
