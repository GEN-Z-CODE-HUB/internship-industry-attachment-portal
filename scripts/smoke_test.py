from __future__ import annotations

import json
import os
from pathlib import Path
import subprocess
import sys
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
from uuid import uuid4


ROOT = Path(__file__).resolve().parents[1]
PROJECT = "internship-portal-m4-smoke"
API_PORT = "18080"
COMPOSE = ["docker", "compose", "--project-name", PROJECT]
BASE_URL = f"http://127.0.0.1:{API_PORT}"
COMPOSE_ENV = os.environ.copy()
COMPOSE_ENV.update(
    {
        "API_PORT": API_PORT,
        "POSTGRES_PORT": "15432",
        "REDIS_PORT": "16379",
    }
)


def run_compose(
    *args: str,
    input_text: str | None = None,
    check: bool = True,
) -> subprocess.CompletedProcess[str]:
    result = subprocess.run(
        [*COMPOSE, *args],
        cwd=ROOT,
        env=COMPOSE_ENV,
        input=input_text,
        capture_output=True,
        text=True,
        timeout=300,
    )
    if check and result.returncode:
        raise RuntimeError(result.stderr.strip() or result.stdout.strip())
    return result


def request_json(
    path: str,
    *,
    method: str = "GET",
    payload: dict[str, str] | None = None,
    timeout: float = 5,
) -> tuple[int, dict[str, object]]:
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    request = Request(
        f"{BASE_URL}{path}",
        data=data,
        headers={"Content-Type": "application/json"},
        method=method,
    )
    try:
        with urlopen(request, timeout=timeout) as response:
            return response.status, json.loads(response.read())
    except HTTPError as error:
        return error.code, json.loads(error.read())


def wait_for_api() -> None:
    deadline = time.monotonic() + 90
    while time.monotonic() < deadline:
        try:
            code, response = request_json("/health", timeout=2)
            if code == 200 and response.get("status") == "healthy":
                print("PASS: FastAPI is healthy and connected to PostgreSQL")
                return
        except (URLError, TimeoutError):
            pass
        time.sleep(2)
    raise RuntimeError("FastAPI did not become healthy within 90 seconds")


def verify_database_failure_handling() -> None:
    run_compose("stop", "db")
    deadline = time.monotonic() + 15
    while time.monotonic() < deadline:
        try:
            code, response = request_json("/health", timeout=3)
            if (
                code == 503
                and response.get("status") == "unhealthy"
                and response.get("database") == "disconnected"
            ):
                print("PASS: /health reports PostgreSQL unavailable")
                break
        except (URLError, TimeoutError):
            pass
        time.sleep(1)
    else:
        raise RuntimeError("API did not report PostgreSQL unavailable")

    run_compose("start", "db")
    wait_for_api()


def wait_for_task(task_id: str) -> dict[str, object]:
    deadline = time.monotonic() + 30
    while time.monotonic() < deadline:
        code, result = request_json(f"/demo/tasks/{task_id}")
        if code != 200:
            raise RuntimeError(f"Task status request failed: HTTP {code}: {result}")
        if result.get("status") == "SUCCESS":
            return result
        if result.get("status") == "FAILURE":
            raise RuntimeError(f"Celery task failed: {result}")
        time.sleep(0.5)
    raise RuntimeError("Celery did not finish the demonstration task within 30 seconds")


def submit_and_verify_task(notification_id: str) -> None:
    code, queued = request_json(
        "/demo/tasks",
        method="POST",
        payload={
            "notification_id": notification_id,
            "recipient": "smoke-test@example.test",
            "message": "Container integration check",
        },
    )
    if code != 202 or queued.get("status") != "queued":
        raise RuntimeError(f"Task was not queued: HTTP {code}: {queued}")
    task = wait_for_task(str(queued["task_id"]))
    expected_result = {"notification_id": notification_id, "status": "processed"}
    if task.get("result") != expected_result:
        raise RuntimeError(f"Unexpected Celery task result: {task}")
    print("PASS: API submitted a task and the Celery worker processed it through Redis")


def database_sql(statement: str, *, check: bool = True) -> subprocess.CompletedProcess[str]:
    return run_compose(
        "exec",
        "-T",
        "db",
        "sh",
        "-c",
        'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"',
        input_text=statement,
        check=check,
    )


def verify_database_persistence() -> None:
    marker = f"m4-{uuid4().hex}"
    database_sql(
        "CREATE TABLE IF NOT EXISTS m4_smoke_persistence (marker text PRIMARY KEY);\n"
        f"INSERT INTO m4_smoke_persistence (marker) VALUES ('{marker}');\n"
    )
    try:
        run_compose("up", "--detach", "--force-recreate", "db")
        deadline = time.monotonic() + 60
        while time.monotonic() < deadline:
            result = database_sql(
                f"SELECT EXISTS (SELECT 1 FROM m4_smoke_persistence "
                f"WHERE marker = '{marker}');",
                check=False,
            )
            if result.returncode == 0 and result.stdout.strip().endswith("t"):
                print("PASS: PostgreSQL data survived database container recreation")
                return
            time.sleep(2)
        raise RuntimeError("PostgreSQL did not recover with the smoke-test row")
    finally:
        database_sql(
            "DROP TABLE IF EXISTS m4_smoke_persistence;",
            check=False,
        )


def run_smoke_test() -> None:
    if not Path(ROOT / ".env").exists():
        raise RuntimeError("Copy .env.example to .env before running the smoke test")
    subprocess.run(
        ["docker", "compose", "version"],
        cwd=ROOT,
        env=COMPOSE_ENV,
        check=True,
        timeout=15,
        capture_output=True,
        text=True,
    )

    print("Starting the isolated Compose project and building its images...")
    try:
        run_compose("up", "--detach", "--build")
        wait_for_api()
        submit_and_verify_task(f"initial-{uuid4().hex}")

        run_compose("stop", "redis")
        time.sleep(2)
        code, failure = request_json(
            "/demo/tasks",
            method="POST",
            payload={
                "notification_id": f"redis-down-{uuid4().hex}",
                "recipient": "smoke-test@example.test",
                "message": "Broker failure check",
            },
            timeout=10,
        )
        if code != 503 or failure.get("detail") != "Background task broker is unavailable":
            raise RuntimeError(f"Broker outage was not surfaced: HTTP {code}: {failure}")
        code, health = request_json("/health")
        if code != 200 or health.get("status") != "healthy":
            raise RuntimeError(f"Database-backed API health regressed with Redis down: {health}")
        print("PASS: Redis outage rejects task submission while database-backed API remains healthy")

        run_compose("start", "redis")
        deadline = time.monotonic() + 45
        while time.monotonic() < deadline:
            ping = run_compose("exec", "-T", "redis", "redis-cli", "ping", check=False)
            if ping.returncode == 0 and "PONG" in ping.stdout:
                break
            time.sleep(2)
        else:
            raise RuntimeError("Redis did not recover within 45 seconds")
        submit_and_verify_task(f"recovered-{uuid4().hex}")

        verify_database_persistence()
        verify_database_failure_handling()
        print("PASS: container integration smoke test completed")
    finally:
        print("Stopping the isolated Compose project; named volumes are preserved...")
        run_compose("down")


if __name__ == "__main__":
    try:
        run_smoke_test()
    except (
        OSError,
        RuntimeError,
        subprocess.SubprocessError,
        json.JSONDecodeError,
        URLError,
    ) as error:
        print(f"FAIL: {error}", file=sys.stderr)
        sys.exit(1)
