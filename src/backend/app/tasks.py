import logging
from typing import Any

from celery import Task

from app.celery_app import celery_app

logger = logging.getLogger(__name__)


class TransientTaskError(Exception):
    pass


class PermanentTaskError(Exception):
    pass


class ResilientTask(Task):
    abstract = True

    def on_retry(
        self,
        exc: Exception,
        task_id: str,
        args: tuple[Any, ...],
        kwargs: dict[str, Any],
        einfo: Any,
    ) -> None:
        logger.warning(
            "Background task will be retried",
            extra={"task_id": task_id, "retry": self.request.retries},
        )

    def on_failure(
        self,
        exc: Exception,
        task_id: str,
        args: tuple[Any, ...],
        kwargs: dict[str, Any],
        einfo: Any,
    ) -> None:
        logger.error(
            "Background task failed permanently",
            extra={
                "task_id": task_id,
                "exception_type": type(exc).__name__,
                "retries": self.request.retries,
            },
        )


def deliver_demo_notification(
    notification_id: str,
    recipient: str,
    message: str,
) -> dict[str, str]:
    if not notification_id.strip() or not recipient.strip() or not message.strip():
        raise PermanentTaskError("Notification fields must not be empty")

    return {"notification_id": notification_id, "status": "processed"}


@celery_app.task(
    bind=True,
    base=ResilientTask,
    name="app.tasks.process_demo_notification",
    autoretry_for=(TransientTaskError,),
    retry_kwargs={"max_retries": 3},
    retry_backoff=True,
    retry_backoff_max=60,
    retry_jitter=False,
)
def process_demo_notification(
    self: ResilientTask,
    notification_id: str,
    recipient: str,
    message: str,
) -> dict[str, str]:
    result = deliver_demo_notification(notification_id, recipient, message)
    logger.info(
        "Demo notification task completed",
        extra={"task_id": self.request.id, "notification_id": notification_id},
    )
    return result
