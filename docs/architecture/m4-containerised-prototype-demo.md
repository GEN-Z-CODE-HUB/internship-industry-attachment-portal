# M4 Containerised Prototype Demonstration Notes

## Purpose

These notes provide a reproducible walkthrough of the FastAPI, PostgreSQL, Redis, and Celery prototype. The integration smoke test automates service startup, health verification, a worker task, Redis failure and recovery, PostgreSQL persistence across database container recreation, database health failure and recovery, and cleanup.

## Prerequisites and setup

- Docker Engine/Desktop with the Docker Compose v2 plugin.
- Python 3.11 or newer.
- Repository checkout with `.env.example`.

From the repository root:

```sh
cp .env.example .env
python scripts/smoke_test.py
```

On PowerShell, use `Copy-Item .env.example .env`. The example password is strictly local development configuration. Do not copy real credentials into `.env.example`, source control, or demonstration output.

## Demonstration sequence

The smoke test uses a dedicated Compose project and non-default host ports so it does not stop or replace the usual development stack:

1. Build the backend image and start PostgreSQL, Redis, FastAPI, and Celery.
2. Verify `/health` reports the API and database as healthy.
3. Submit a demonstration notification through `POST /demo/tasks`, then poll `GET /demo/tasks/{task_id}` until the worker reports success.
4. Stop Redis and confirm task submission returns HTTP 503 while the database-backed API remains healthy.
5. Restart Redis and verify a new task is processed.
6. Insert a unique temporary row, recreate the PostgreSQL container, and verify the row remains in the named volume.
7. Verify `/health` reports PostgreSQL unavailable when its container is stopped, then verify health recovers when PostgreSQL restarts.
8. Remove the temporary table and stop the isolated services. Named volumes are preserved.

The demonstration task does not send email or modify real business records. The API's `/health` endpoint measures PostgreSQL availability; queue availability is surfaced separately by task submission.

## Expected smoke-test output

The script prints `PASS` lines for each verified behavior, ending with:

```text
PASS: container integration smoke test completed
Stopping the isolated Compose project; named volumes are preserved...
```

Capture the actual terminal output together with `docker compose version` and the checked-out Git revision when recording milestone evidence. The test stops its containers even if an assertion fails; if Docker is interrupted, inspect the isolated project with `docker compose --project-name internship-portal-m4-smoke ps`.

## Manual operation and cleanup

For an interactive stack instead of the isolated smoke-test project:

```sh
docker compose up --build
docker compose ps
docker compose logs -f api worker db redis
docker compose down
```

The normal project name is the repository directory name. `docker compose down` preserves named volumes; use `docker compose down --volumes` only when intentionally deleting local PostgreSQL and Redis data.

## Evidence status

Successful execution evidence must come from running the smoke test on a machine with Docker available. The test code and expected output are included here; expected output is not a claim that the containers were executed in an environment without Docker.
