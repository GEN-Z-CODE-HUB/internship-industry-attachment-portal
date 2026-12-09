# Backend Containerised Prototype

The Compose stack runs FastAPI, PostgreSQL, Redis, and a Celery worker. From the repository root, create a local environment file and start the services:

```sh
cp .env.example .env
docker compose up --build --detach
docker compose ps
```

In PowerShell, use `Copy-Item .env.example .env`. The example password is for local development only; never use it in a shared or production environment. Keep `.env` uncommitted. If you choose a different password, use URL-safe characters because Compose also uses it in `DATABASE_URL`.

The API is available at `http://localhost:8000`; interactive API documentation is at `http://localhost:8000/docs`. Compose binds the API, PostgreSQL, and Redis host ports to localhost. It waits for PostgreSQL before starting the API. The API does not depend on Redis to start, so database-backed API functionality and `/health` remain available during a broker outage.

`GET /health` returns HTTP 200 with `{"status":"healthy","api":"healthy","database":"connected"}` when PostgreSQL is reachable. It returns HTTP 503 with `{"status":"unhealthy","api":"healthy","database":"disconnected"}` when the database is unavailable. Redis availability is reported through task submission, not this database readiness endpoint.

## Demonstrate background tasks and service resilience

Submit a demonstration notification task:

```sh
curl -X POST http://localhost:8000/demo/tasks \
  -H "Content-Type: application/json" \
  -d '{"notification_id":"demo-1","recipient":"student@example.test","message":"Attachment reminder"}'
```

PowerShell's `curl` alias can differ from curl; use `curl.exe` or `Invoke-RestMethod` there. The endpoint returns HTTP 202 and a `task_id`. Poll the task until `status` is `SUCCESS`:

```sh
curl http://localhost:8000/demo/tasks/<task_id>
```

The task is deliberately a no-op demonstration; it does not send a real notification or modify business records. Transient errors are retried up to three times with exponential backoff; task submission fails explicitly with HTTP 503 if Redis is unavailable.

From the repository root, run the integration smoke test to start an isolated Compose project, verify the API and worker task, demonstrate Redis failure/recovery, verify PostgreSQL data survives container recreation, and stop the test containers:

```sh
python scripts/smoke_test.py
```

The smoke test requires Docker Compose and a root `.env` file. It uses separate host ports and a dedicated Compose project name; named volumes are preserved after it stops. See [M4 demonstration notes](../../docs/architecture/m4-containerised-prototype-demo.md).

Run backend unit tests without Docker from this directory:

```sh
python -m pip install -r requirements-dev.txt
python -m pytest tests
```

To stop the normal development stack while preserving database and Redis data, run `docker compose down`. Remove those volumes only when you intend to delete local data: `docker compose down --volumes`.

The backend image installs hash-locked dependencies from `requirements.lock` and runs as a non-root user. Regenerate the lock after changing `requirements.txt` with `pip-compile --generate-hashes --output-file=requirements.lock requirements.txt` from `src/backend`. This setup is for local development and does not provide production secrets or security configuration.
