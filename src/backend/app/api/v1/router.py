import json
from datetime import datetime, timezone
from threading import Lock
from time import monotonic

from fastapi import APIRouter, Depends, HTTPException, Query, Request, Response
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import get_current_user, get_db, require_roles
from app.api.v1.schemas import *
from app.core.config import settings
from app.core.security import create_access_token, hash_password, verify_password
from app.db.models import *

router = APIRouter()
login_attempts: dict[str, list[float]] = {}
login_attempts_lock = Lock()


def audit(db: Session, actor_id: str | None, action: str, resource_type: str, resource_id: str | None, metadata: dict | None = None):
    db.add(AuditEvent(actor_id=actor_id, action=action, resource_type=resource_type, resource_id=resource_id,
                      metadata_json=json.dumps(metadata, sort_keys=True) if metadata else None))


def utc_now():
    return datetime.now(timezone.utc)


def login_allowed(email: str) -> bool:
    key = email.lower()
    now = monotonic()
    with login_attempts_lock:
        attempts = [timestamp for timestamp in login_attempts.get(key, []) if now - timestamp < settings.login_window_seconds]
        if len(attempts) >= settings.login_max_attempts:
            login_attempts[key] = attempts
            return False
        login_attempts[key] = attempts
        return True


def record_failed_login(email: str):
    with login_attempts_lock:
        login_attempts.setdefault(email.lower(), []).append(monotonic())


def get_company_for_representative(db: Session, user: User) -> Company:
    link = db.scalar(select(CompanyRepresentative).where(CompanyRepresentative.user_id == user.id))
    if link is None:
        raise HTTPException(403, "Company Representative profile not provisioned")
    company = db.get(Company, link.company_id)
    if company is None:
        raise HTTPException(404, "Company not found")
    return company


@router.post("/auth/login", response_model=TokenResponse)
def login(payload: LoginRequest, request: Request, db: Session = Depends(get_db)):
    if not login_allowed(str(payload.email)):
        raise HTTPException(429, "Too many login attempts")
    user = db.scalar(select(User).where(User.email == str(payload.email).lower()))
    if user is None or not user.is_active or not verify_password(payload.password, user.password_hash):
        record_failed_login(str(payload.email))
        raise HTTPException(401, "Invalid email or password")
    return TokenResponse(
        access_token=create_access_token(user.id, user.role.value),
        expires_in=settings.access_token_minutes * 60,
    )


@router.get("/auth/me", response_model=UserResponse)
def current_user(user: User = Depends(get_current_user)) -> UserResponse:
    return UserResponse(
        id=user.id,
        email=user.email,
        role=user.role.value,
        is_active=user.is_active,
    )


@router.post("/auth/logout", status_code=204)
def logout(user: User = Depends(require_roles(*list(Role)))):
    # Stateless bearer tokens cannot be revoked by this endpoint. Tokens remain short-lived.
    return Response(status_code=204)


@router.post("/users", response_model=UserResponse, status_code=201)
def provision_user(
    payload: ProvisionUserRequest,
    db: Session = Depends(get_db),
    admin: User = Depends(require_roles(Role.UNIVERSITY_ADMINISTRATOR)),
):
    email = str(payload.email).lower()
    if db.scalar(select(User).where(User.email == email)):
        raise HTTPException(409, "An account with that email already exists")
    role = Role(payload.role)
    user = User(email=email, password_hash=hash_password(payload.password), role=role)
    db.add(user)
    db.flush()
    if role == Role.STUDENT:
        if not payload.full_name or not payload.student_number or not payload.programme:
            db.rollback()
            raise HTTPException(422, "Student provisioning requires profile details")
        db.add(StudentProfile(user_id=user.id, full_name=payload.full_name,
                              student_number=payload.student_number, programme=payload.programme))
    audit(db, admin.id, "user.provisioned", "user", user.id, {"role": role.value})
    db.commit()
    db.refresh(user)
    return UserResponse(id=user.id, email=user.email, role=user.role.value, is_active=user.is_active)


@router.post("/companies", response_model=CompanyResponse, status_code=201)
def submit_company_registration(
    payload: CompanyCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.COMPANY_REPRESENTATIVE)),
):
    existing = db.scalar(select(CompanyRepresentative).where(CompanyRepresentative.user_id == user.id))
    if existing:
        raise HTTPException(409, "A company is already associated with this account")
    company = Company(name=payload.name, registration_number=payload.registration_number,
                      address=payload.address, status="pending")
    db.add(company)
    db.flush()
    db.add(CompanyRepresentative(user_id=user.id, company_id=company.id))
    audit(db, user.id, "company.submitted", "company", company.id)
    db.commit()
    db.refresh(company)
    return CompanyResponse.model_validate(company, from_attributes=True)


@router.get("/companies", response_model=list[CompanyResponse])
def list_companies(
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.UNIVERSITY_SUPERVISOR, Role.UNIVERSITY_ADMINISTRATOR)),
):
    companies = db.scalars(select(Company).order_by(Company.created_at.desc())).all()
    return [CompanyResponse.model_validate(item, from_attributes=True) for item in companies]


@router.post("/companies/{company_id}/decision", response_model=CompanyResponse)
def decide_company(
    company_id: str,
    payload: CompanyDecision,
    db: Session = Depends(get_db),
    supervisor: User = Depends(require_roles(Role.UNIVERSITY_SUPERVISOR)),
):
    company = db.get(Company, company_id)
    if company is None:
        raise HTTPException(404, "Company not found")
    if company.status != "pending":
        raise HTTPException(409, "Company registration has already been reviewed")
    company.status = payload.decision
    company.reviewed_by_id = supervisor.id
    company.reviewed_at = utc_now()
    audit(db, supervisor.id, f"company.{payload.decision}", "company", company.id)
    db.commit()
    db.refresh(company)
    return CompanyResponse.model_validate(company, from_attributes=True)


@router.post("/opportunities", response_model=OpportunityResponse, status_code=201)
def create_opportunity(
    payload: OpportunityCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.COMPANY_REPRESENTATIVE)),
):
    company = get_company_for_representative(db, user)
    if company.status != "approved":
        raise HTTPException(403, "Company registration must be approved before publishing opportunities")
    deadline = payload.application_deadline
    if deadline.tzinfo is None:
        deadline = deadline.replace(tzinfo=timezone.utc)
    if deadline <= utc_now():
        raise HTTPException(422, "Application deadline must be in the future")
    opportunity = Opportunity(company_id=company.id, title=payload.title, description=payload.description,
                              location=payload.location, duration_months=payload.duration_months,
                              application_deadline=deadline, status="draft")
    db.add(opportunity)
    audit(db, user.id, "opportunity.created", "opportunity", None)
    db.flush()
    audit(db, user.id, "opportunity.created", "opportunity", opportunity.id)
    db.commit()
    db.refresh(opportunity)
    return OpportunityResponse.model_validate(opportunity, from_attributes=True)


@router.get("/opportunities", response_model=list[OpportunityResponse])
def list_opportunities(
    status_filter: str | None = Query(default="published", alias="status"),
    db: Session = Depends(get_db),
):
    query = select(Opportunity)
    if status_filter:
        query = query.where(Opportunity.status == status_filter)
    opportunities = db.scalars(query.order_by(Opportunity.created_at.desc())).all()
    return [OpportunityResponse.model_validate(item, from_attributes=True) for item in opportunities]


@router.patch("/opportunities/{opportunity_id}", response_model=OpportunityResponse)
def update_opportunity(
    opportunity_id: str,
    payload: OpportunityUpdate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.COMPANY_REPRESENTATIVE)),
):
    opportunity = db.get(Opportunity, opportunity_id)
    company = get_company_for_representative(db, user)
    if opportunity is None or opportunity.company_id != company.id:
        raise HTTPException(404, "Opportunity not found")
    changes = payload.model_dump(exclude_unset=True)
    if "application_deadline" in changes:
        deadline = changes["application_deadline"]
        if deadline.tzinfo is None:
            deadline = deadline.replace(tzinfo=timezone.utc)
        if deadline <= utc_now():
            raise HTTPException(422, "Application deadline must be in the future")
        changes["application_deadline"] = deadline
    if changes.get("status") == "published" and company.status != "approved":
        raise HTTPException(403, "Company registration must be approved")
    for key, value in changes.items():
        setattr(opportunity, key, value)
    audit(db, user.id, "opportunity.updated", "opportunity", opportunity.id, changes)
    db.commit()
    db.refresh(opportunity)
    return OpportunityResponse.model_validate(opportunity, from_attributes=True)


@router.post("/applications", response_model=ApplicationResponse, status_code=201)
def submit_application(
    payload: ApplicationCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.STUDENT)),
):
    profile = db.scalar(select(StudentProfile).where(StudentProfile.user_id == user.id))
    if profile is None:
        raise HTTPException(403, "Student profile not provisioned")
    opportunity = db.get(Opportunity, payload.opportunity_id)
    if opportunity is None:
        raise HTTPException(404, "Opportunity not found")
    if opportunity.status != "published":
        raise HTTPException(409, "Opportunity is not open for applications")
    deadline = opportunity.application_deadline
    if deadline.tzinfo is None:
        deadline = deadline.replace(tzinfo=timezone.utc)
    if deadline <= utc_now():
        raise HTTPException(409, "Application deadline has passed")
    existing = db.scalar(select(Application).where(
        Application.student_id == profile.id,
        Application.opportunity_id == opportunity.id,
    ))
    if existing:
        raise HTTPException(409, "A student application for this opportunity already exists")
    application = Application(student_id=profile.id, opportunity_id=opportunity.id, cover_note=payload.cover_note)
    db.add(application)
    db.flush()
    audit(db, user.id, "application.submitted", "application", application.id)
    db.commit()
    db.refresh(application)
    return ApplicationResponse.model_validate(application, from_attributes=True)


@router.get("/applications", response_model=list[ApplicationResponse])
def list_applications(
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.STUDENT, Role.COMPANY_REPRESENTATIVE)),
):
    if user.role == Role.STUDENT:
        profile = db.scalar(select(StudentProfile).where(StudentProfile.user_id == user.id))
        if profile is None:
            return []
        applications = db.scalars(select(Application).where(Application.student_id == profile.id)).all()
    else:
        company = get_company_for_representative(db, user)
        applications = db.scalars(select(Application).join(Opportunity).where(
            Opportunity.company_id == company.id
        ).order_by(Application.submitted_at.desc())).all()
    return [ApplicationResponse.model_validate(item, from_attributes=True) for item in applications]


@router.post("/applications/{application_id}/decision", response_model=ApplicationResponse)
def decide_application(
    application_id: str,
    payload: ApplicationDecision,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.COMPANY_REPRESENTATIVE)),
):
    application = db.get(Application, application_id)
    company = get_company_for_representative(db, user)
    if application is None:
        raise HTTPException(404, "Application not found")
    opportunity = db.get(Opportunity, application.opportunity_id)
    if opportunity is None or opportunity.company_id != company.id:
        raise HTTPException(404, "Application not found")
    if application.status != "submitted":
        raise HTTPException(409, "Application has already been decided")
    application.status = payload.decision
    application.decided_at = utc_now()
    audit(db, user.id, f"application.{payload.decision}", "application", application.id)
    db.commit()
    db.refresh(application)
    return ApplicationResponse.model_validate(application, from_attributes=True)


@router.post("/applications/{application_id}/interview", response_model=InterviewResponse, status_code=201)
def schedule_interview(
    application_id: str,
    payload: InterviewCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.COMPANY_REPRESENTATIVE)),
):
    application = db.get(Application, application_id)
    company = get_company_for_representative(db, user)
    if application is None:
        raise HTTPException(404, "Application not found")
    opportunity = db.get(Opportunity, application.opportunity_id)
    if opportunity is None or opportunity.company_id != company.id:
        raise HTTPException(404, "Application not found")
    if application.status != "accepted":
        raise HTTPException(409, "Interview requires an accepted application")
    if application.interview is not None:
        raise HTTPException(409, "An interview is already scheduled")
    scheduled = payload.scheduled_at
    if scheduled.tzinfo is None:
        scheduled = scheduled.replace(tzinfo=timezone.utc)
    if scheduled <= utc_now():
        raise HTTPException(422, "Interview time must be in the future")
    interview = Interview(application_id=application.id, scheduled_at=scheduled, location=payload.location)
    db.add(interview)
    db.flush()
    audit(db, user.id, "interview.scheduled", "interview", interview.id)
    db.commit()
    db.refresh(interview)
    return InterviewResponse.model_validate(interview, from_attributes=True)


@router.post("/interviews/{interview_id}/outcome", response_model=InterviewResponse)
def record_interview_outcome(
    interview_id: str,
    payload: InterviewOutcome,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.COMPANY_REPRESENTATIVE)),
):
    interview = db.get(Interview, interview_id)
    company = get_company_for_representative(db, user)
    if interview is None:
        raise HTTPException(404, "Interview not found")
    application = db.get(Application, interview.application_id)
    opportunity = db.get(Opportunity, application.opportunity_id) if application else None
    if opportunity is None or opportunity.company_id != company.id:
        raise HTTPException(404, "Interview not found")
    if interview.outcome is not None:
        raise HTTPException(409, "Interview outcome has already been recorded")
    interview.outcome = payload.outcome
    interview.outcome_at = utc_now()
    audit(db, user.id, "interview.outcome_recorded", "interview", interview.id, {"outcome": payload.outcome})
    db.commit()
    db.refresh(interview)
    return InterviewResponse.model_validate(interview, from_attributes=True)


@router.post("/placements", response_model=PlacementResponse, status_code=201)
def create_placement(
    payload: PlacementCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.COMPANY_REPRESENTATIVE)),
):
    company = get_company_for_representative(db, user)
    application = db.get(Application, payload.application_id)
    if application is None:
        raise HTTPException(404, "Application not found")
    opportunity = db.get(Opportunity, application.opportunity_id)
    if opportunity is None or opportunity.company_id != company.id:
        raise HTTPException(404, "Application not found")
    interview = db.scalar(select(Interview).where(Interview.application_id == application.id))
    if interview is None or interview.outcome != "passed":
        raise HTTPException(409, "A placement requires a successful interview")
    if application.placement is not None:
        raise HTTPException(409, "A formal placement already exists for this application")
    start = payload.start_date
    end = payload.end_date
    if start.tzinfo is None:
        start = start.replace(tzinfo=timezone.utc)
    if end.tzinfo is None:
        end = end.replace(tzinfo=timezone.utc)
    if end <= start:
        raise HTTPException(422, "End date must be after start date")
    placement = Placement(application_id=application.id, responsible_representative_id=user.id,
                          start_date=start, end_date=end)
    db.add(placement)
    db.flush()
    audit(db, user.id, "placement.created", "placement", placement.id)
    db.commit()
    db.refresh(placement)
    return PlacementResponse.model_validate(placement, from_attributes=True)


@router.get("/placements", response_model=list[PlacementResponse])
def list_placements(
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.STUDENT, Role.COMPANY_REPRESENTATIVE, Role.UNIVERSITY_SUPERVISOR, Role.UNIVERSITY_ADMINISTRATOR)),
):
    if user.role == Role.STUDENT:
        profile = db.scalar(select(StudentProfile).where(StudentProfile.user_id == user.id))
        placements = db.scalars(select(Placement).join(Application).where(
            Application.student_id == profile.id
        )).all() if profile else []
    elif user.role == Role.COMPANY_REPRESENTATIVE:
        company = get_company_for_representative(db, user)
        placements = db.scalars(select(Placement).join(Application).join(Opportunity).where(
            Opportunity.company_id == company.id
        )).all()
    else:
        placements = db.scalars(select(Placement)).all()
    return [PlacementResponse.model_validate(item, from_attributes=True) for item in placements]


@router.post("/logbook", response_model=LogbookResponse, status_code=201)
def create_logbook_entry(
    payload: LogbookCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.STUDENT)),
):
    profile = db.scalar(select(StudentProfile).where(StudentProfile.user_id == user.id))
    if profile is None:
        raise HTTPException(403, "Student profile not provisioned")
    entry_date = payload.entry_date
    if entry_date.tzinfo is None:
        entry_date = entry_date.replace(tzinfo=timezone.utc)
    entry = LogbookEntry(student_id=profile.id, entry_date=entry_date, title=payload.title, content=payload.content)
    db.add(entry)
    db.flush()
    audit(db, user.id, "logbook.created", "logbook_entry", entry.id)
    db.commit()
    db.refresh(entry)
    return LogbookResponse.model_validate(entry, from_attributes=True)


@router.get("/logbook", response_model=list[LogbookResponse])
def list_logbook(
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.STUDENT)),
):
    profile = db.scalar(select(StudentProfile).where(StudentProfile.user_id == user.id))
    if profile is None:
        return []
    entries = db.scalars(select(LogbookEntry).where(LogbookEntry.student_id == profile.id).order_by(LogbookEntry.entry_date.desc())).all()
    return [LogbookResponse.model_validate(item, from_attributes=True) for item in entries]


@router.patch("/logbook/{entry_id}", response_model=LogbookResponse)
def update_logbook_entry(
    entry_id: str,
    payload: LogbookUpdate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.STUDENT)),
):
    profile = db.scalar(select(StudentProfile).where(StudentProfile.user_id == user.id))
    entry = db.get(LogbookEntry, entry_id)
    if entry is None or profile is None or entry.student_id != profile.id:
        raise HTTPException(404, "Logbook entry not found")
    for key, value in payload.model_dump(exclude_unset=True).items():
        if key == "entry_date" and value.tzinfo is None:
            value = value.replace(tzinfo=timezone.utc)
        setattr(entry, key, value)
    audit(db, user.id, "logbook.updated", "logbook_entry", entry.id)
    db.commit()
    db.refresh(entry)
    return LogbookResponse.model_validate(entry, from_attributes=True)


@router.delete("/logbook/{entry_id}", status_code=204)
def delete_logbook_entry(
    entry_id: str,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.STUDENT)),
):
    profile = db.scalar(select(StudentProfile).where(StudentProfile.user_id == user.id))
    entry = db.get(LogbookEntry, entry_id)
    if entry is None or profile is None or entry.student_id != profile.id:
        raise HTTPException(404, "Logbook entry not found")
    db.delete(entry)
    audit(db, user.id, "logbook.deleted", "logbook_entry", entry.id)
    db.commit()
    return Response(status_code=204)


@router.post("/reports", response_model=ReportResponse, status_code=201)
def create_report(
    payload: ReportCreate,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.UNIVERSITY_SUPERVISOR)),
):
    report = Report(owner_id=user.id, title=payload.title, content=payload.content)
    db.add(report)
    db.flush()
    audit(db, user.id, "report.created", "report", report.id)
    db.commit()
    db.refresh(report)
    return ReportResponse.model_validate(report, from_attributes=True)


@router.post("/reports/{report_id}/submit", response_model=ReportResponse)
def submit_report(
    report_id: str,
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.UNIVERSITY_SUPERVISOR)),
):
    report = db.get(Report, report_id)
    if report is None or report.owner_id != user.id:
        raise HTTPException(404, "Report not found")
    if report.status == "submitted":
        raise HTTPException(409, "Report has already been submitted")
    report.status = "submitted"
    report.submitted_at = utc_now()
    audit(db, user.id, "report.submitted", "report", report.id)
    db.commit()
    db.refresh(report)
    return ReportResponse.model_validate(report, from_attributes=True)


@router.get("/reports", response_model=list[ReportResponse])
def list_reports(
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.UNIVERSITY_SUPERVISOR, Role.UNIVERSITY_ADMINISTRATOR)),
):
    query = select(Report)
    if user.role == Role.UNIVERSITY_SUPERVISOR:
        query = query.where(Report.owner_id == user.id)
    else:
        query = query.where(Report.status == "submitted")
    reports = db.scalars(query.order_by(Report.created_at.desc())).all()
    return [ReportResponse.model_validate(item, from_attributes=True) for item in reports]
