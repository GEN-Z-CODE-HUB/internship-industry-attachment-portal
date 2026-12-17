import asyncio
import logging
import os
from typing import Literal

import asyncpg
from fastapi import FastAPI, HTTPException, Request, Response, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel

from app.api.v1.router import router as api_v1_router
from app.core.config import settings

logger = logging.getLogger(__name__)

app = FastAPI(
    title="Internship and Industrial Attachment Portal API",
    version="0.2.0",
    docs_url="/docs" if settings.environment != "production" else None,
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)


@app.middleware("http")
async def security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["X-Frame-Options"] = "DENY"
    if settings.environment == "production":
        response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
        response.headers["Content-Security-Policy"] = "default-src 'none'; frame-ancestors 'none'"
    return response


@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    detail = exc.detail if isinstance(exc.detail, str) else "Request failed"
    return JSONResponse(status_code=exc.status_code, content={"detail": detail})
from celery.result import AsyncResult
from fastapi import FastAPI, HTTPException, Response, status
from kombu.exceptions import OperationalError
from pydantic import BaseModel
from redis.exceptions import RedisError

from app.celery_app import celery_app
from app.tasks import process_demo_notification
from fastapi import FastAPI, Response, status
from pydantic import BaseModel

logger = logging.getLogger(__name__)

app = FastAPI(title="Internship and Industrial Attachment Portal API")


class HealthResponse(BaseModel):
    status: Literal["healthy", "unhealthy"]
    api: Literal["healthy"]
    database: Literal["connected", "disconnected"]


async def _database_is_connected() -> bool:
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        return False

    try:
        connection = await asyncpg.connect(database_url, timeout=1.0)
        try:
            return await connection.fetchval("SELECT 1", timeout=1.0) == 1
        finally:
            await connection.close()
       except (asyncpg.PostgresError, OSError, asyncio.TimeoutError, ValueError) as error:
    except (
        asyncpg.PostgresError,
        OSError,
        asyncio.TimeoutError,
        ValueError,
    ) as error:
        logger.warning("Database health check failed (%s)", type(error).__name__)
        return False


@app.get("/health", response_model=HealthResponse, responses={503: {"model": HealthResponse}})
@app.post(
    "/demo/tasks",
    response_model=DemoTaskResponse,
    response_model_exclude_none=True,
    status_code=status.HTTP_202_ACCEPTED,
)
def enqueue_demo_task(request: DemoNotificationRequest) -> DemoTaskResponse:
    try:
        task = process_demo_notification.delay(
            request.notification_id,
            request.recipient,
            request.message,
        )
    except (OperationalError, OSError, RedisError, TimeoutError) as error:
        logger.warning("Demo task could not be queued (%s)", type(error).__name__)
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Background task broker is unavailable",
        ) from error

    return DemoTaskResponse(task_id=task.id, status="queued")


@app.get(
    "/demo/tasks/{task_id}",
    response_model=DemoTaskResponse,
    response_model_exclude_none=True,
)
def get_demo_task(task_id: str) -> DemoTaskResponse:
    try:
        task = AsyncResult(task_id, app=celery_app)
        task_status = task.status
        task_result = task.result if task_status == "SUCCESS" else None
    except (OperationalError, OSError, RedisError, TimeoutError) as error:
        logger.warning("Demo task status is unavailable (%s)", type(error).__name__)
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Background task status is unavailable",
        ) from error

    return DemoTaskResponse(
        task_id=task_id,
        status=task_status,
        result=task_result,
    )


@app.get(
    "/health",
    response_model=HealthResponse,
    responses={status.HTTP_503_SERVICE_UNAVAILABLE: {"model": HealthResponse}},
)
async def health_check(response: Response) -> HealthResponse:
    database_connected = await _database_is_connected()
    if not database_connected:
        response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE

    return HealthResponse(
        status="healthy" if database_connected else "unhealthy",
        api="healthy",
        database="connected" if database_connected else "disconnected",
    )


app.include_router(api_v1_router, prefix="/api/v1")
