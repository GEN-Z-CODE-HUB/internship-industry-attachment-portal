import asyncio
import logging
import os
from typing import Literal

import asyncpg
from fastapi import FastAPI, Response, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

logger = logging.getLogger(__name__)

app = FastAPI(title="Internship and Industrial Attachment Portal API")
cors_origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173",
    ).split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_methods=["GET"],
    allow_headers=["*"],
)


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
    except (
        asyncpg.PostgresError,
        OSError,
        asyncio.TimeoutError,
        ValueError,
    ) as error:
        logger.warning("Database health check failed (%s)", type(error).__name__)
        return False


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
