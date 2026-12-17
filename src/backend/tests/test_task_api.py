from types import SimpleNamespace
from unittest.mock import Mock

from httpx import ASGITransport, AsyncClient
import pytest
from redis.exceptions import ConnectionError

from app.main import app


@pytest.mark.anyio
async def test_demo_task_endpoint_queues_task(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    delay = Mock(return_value=SimpleNamespace(id="task-123"))
    monkeypatch.setattr(
        "app.main.process_demo_notification",
        SimpleNamespace(delay=delay),
    )

    async with AsyncClient(
        transport=ASGITransport(app=app),
        base_url="http://test",
    ) as client:
        response = await client.post(
            "/demo/tasks",
            json={
                "notification_id": "notification-123",
                "recipient": "student@example.test",
                "message": "Attachment reminder",
            },
        )

    assert response.status_code == 202
    assert response.json() == {"task_id": "task-123", "status": "queued"}
    delay.assert_called_once_with(
        "notification-123",
        "student@example.test",
        "Attachment reminder",
    )


@pytest.mark.anyio
async def test_demo_task_endpoint_reports_broker_unavailable(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    delay = Mock(side_effect=ConnectionError("broker unavailable"))
    monkeypatch.setattr(
        "app.main.process_demo_notification",
        SimpleNamespace(delay=delay),
    )

    async with AsyncClient(
        transport=ASGITransport(app=app),
        base_url="http://test",
    ) as client:
        response = await client.post(
            "/demo/tasks",
            json={
                "notification_id": "notification-123",
                "recipient": "student@example.test",
                "message": "Attachment reminder",
            },
        )

    assert response.status_code == 503
    assert response.json() == {
        "detail": "Background task broker is unavailable",
    }


@pytest.mark.anyio
async def test_demo_task_status_returns_success_result(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(
        "app.main.AsyncResult",
        Mock(
            return_value=SimpleNamespace(
                status="SUCCESS",
                result={"notification_id": "notification-123", "status": "processed"},
            )
        ),
    )

    async with AsyncClient(
        transport=ASGITransport(app=app),
        base_url="http://test",
    ) as client:
        response = await client.get("/demo/tasks/task-123")

    assert response.status_code == 200
    assert response.json() == {
        "task_id": "task-123",
        "status": "SUCCESS",
        "result": {"notification_id": "notification-123", "status": "processed"},
    }


@pytest.mark.anyio
async def test_demo_task_status_reports_result_backend_unavailable(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(
        "app.main.AsyncResult",
        Mock(side_effect=ConnectionError("result backend unavailable")),
    )

    async with AsyncClient(
        transport=ASGITransport(app=app),
        base_url="http://test",
    ) as client:
        response = await client.get("/demo/tasks/task-123")

    assert response.status_code == 503
    assert response.json() == {
        "detail": "Background task status is unavailable",
    }
