import logging

from celery.contrib.testing.worker import start_worker
import pytest

from app import tasks
from app.tasks import (
    PermanentTaskError,
    TransientTaskError,
    process_demo_notification,
)


def test_demo_notification_task_succeeds() -> None:
    result = process_demo_notification.apply(
        args=("notification-1", "student@example.test", "Attachment reminder"),
    )

    assert result.successful()
    assert result.result == {
        "notification_id": "notification-1",
        "status": "processed",
    }


def test_celery_worker_executes_demo_notification() -> None:
    with start_worker(
        process_demo_notification.app,
        pool="solo",
        perform_ping_check=False,
    ):
        result = process_demo_notification.apply_async(
            args=("notification-worker", "student@example.test", "Reminder"),
        )
        assert result.get(timeout=5) == {
            "notification_id": "notification-worker",
            "status": "processed",
        }


def test_transient_failure_retries_then_succeeds(
    monkeypatch: pytest.MonkeyPatch,
    caplog: pytest.LogCaptureFixture,
) -> None:
    attempts = 0

    def fail_twice(
        notification_id: str,
        recipient: str,
        message: str,
    ) -> dict[str, str]:
        nonlocal attempts
        attempts += 1
        if attempts < 3:
            raise TransientTaskError("Temporary provider failure")
        return {"notification_id": notification_id, "status": "processed"}

    monkeypatch.setattr(tasks, "deliver_demo_notification", fail_twice)
    caplog.set_level(logging.WARNING)

    result = process_demo_notification.apply(
        args=("notification-2", "student@example.test", "Reminder"),
    )

    assert result.successful()
    assert attempts == 3
    assert "Background task will be retried" in caplog.text


def test_transient_failure_stops_after_retry_limit(
    monkeypatch: pytest.MonkeyPatch,
    caplog: pytest.LogCaptureFixture,
) -> None:
    attempts = 0

    def always_fail(
        notification_id: str,
        recipient: str,
        message: str,
    ) -> dict[str, str]:
        nonlocal attempts
        attempts += 1
        raise TransientTaskError("Temporary provider failure")

    monkeypatch.setattr(tasks, "deliver_demo_notification", always_fail)
    caplog.set_level(logging.ERROR)

    result = process_demo_notification.apply(
        args=("notification-3", "student@example.test", "Reminder"),
    )

    assert result.failed()
    assert isinstance(result.result, TransientTaskError)
    assert attempts == 4
    assert "Background task failed permanently" in caplog.text


def test_permanent_failure_is_not_retried(
    monkeypatch: pytest.MonkeyPatch,
    caplog: pytest.LogCaptureFixture,
) -> None:
    attempts = 0

    def fail_permanently(
        notification_id: str,
        recipient: str,
        message: str,
    ) -> dict[str, str]:
        nonlocal attempts
        attempts += 1
        raise PermanentTaskError("Invalid notification")

    monkeypatch.setattr(tasks, "deliver_demo_notification", fail_permanently)
    caplog.set_level(logging.ERROR)

    result = process_demo_notification.apply(
        args=("notification-4", "student@example.test", "Reminder"),
    )

    assert result.failed()
    assert isinstance(result.result, PermanentTaskError)
    assert attempts == 1
    assert "Background task failed permanently" in caplog.text


def test_repeated_demo_execution_is_idempotent() -> None:
    args = ("notification-5", "student@example.test", "Reminder")

    first_result = process_demo_notification.apply(args=args)
    second_result = process_demo_notification.apply(args=args)

    assert first_result.result == second_result.result
    assert first_result.result["notification_id"] == "notification-5"
    assert process_demo_notification.max_retries == 3
    assert process_demo_notification.retry_backoff is True
    assert process_demo_notification.retry_backoff_max == 60
