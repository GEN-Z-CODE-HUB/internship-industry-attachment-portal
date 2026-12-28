from unittest.mock import AsyncMock

import asyncpg
import pytest
from httpx import ASGITransport, AsyncClient

from app.main import app


@pytest.mark.anyio
async def test_health_endpoint_returns_healthy_when_database_is_connected(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    connection = AsyncMock()
    connection.fetchval.return_value = 1
    monkeypatch.setenv("DATABASE_URL", "postgresql://user:password@localhost/database")
    connect = AsyncMock(return_value=connection)
    monkeypatch.setattr(asyncpg, "connect", connect)

    async with AsyncClient(
        transport=ASGITransport(app=app),
        base_url="http://test",
        headers={"Origin": "http://localhost:5173"},
    ) as client:
        response = await client.get("/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "healthy",
        "api": "healthy",
        "database": "connected",
    }
    assert response.headers["access-control-allow-origin"] == "http://localhost:5173"
    connect.assert_awaited_once_with(
        "postgresql://user:password@localhost/database",
        timeout=1.0,
    )
    connection.fetchval.assert_awaited_once_with("SELECT 1", timeout=1.0)
    connection.close.assert_awaited_once()


@pytest.mark.anyio
async def test_health_endpoint_returns_service_unavailable_when_database_is_unreachable(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setenv("DATABASE_URL", "postgresql://user:password@localhost/database")

    async def fail_to_connect(*args: object, **kwargs: object) -> None:
        raise OSError("connection failed: password must not be exposed")

    connect = AsyncMock(side_effect=fail_to_connect)
    monkeypatch.setattr(asyncpg, "connect", connect)

    async with AsyncClient(
        transport=ASGITransport(app=app),
        base_url="http://test",
        headers={"Origin": "http://localhost:5173"},
    ) as client:
        response = await client.get("/health")

    assert response.status_code == 503
    assert response.json() == {
        "status": "unhealthy",
        "api": "healthy",
        "database": "disconnected",
    }
    assert response.headers["access-control-allow-origin"] == "http://localhost:5173"
    assert "password" not in response.text


@pytest.mark.anyio
async def test_health_endpoint_returns_service_unavailable_without_database_url(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.delenv("DATABASE_URL", raising=False)

    async with AsyncClient(
        transport=ASGITransport(app=app),
        base_url="http://test",
    ) as client:
        response = await client.get("/health")

    assert response.status_code == 503
    assert response.json() == {
        "status": "unhealthy",
        "api": "healthy",
        "database": "disconnected",
    }
