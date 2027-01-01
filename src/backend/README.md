# Backend Development Environment


From the repository root, copy the example environment file and start the stack:

```sh
cp .env.example .env
docker compose up --build
```

In PowerShell, use `Copy-Item .env.example .env`. The example password is for local development only. If you change it, use a URL-safe value because Compose builds `DATABASE_URL` from the credentials.

Compose starts the FastAPI API, PostgreSQL, Redis, and Celery worker. The API and worker use the same image, built from `src/backend/Dockerfile`. PostgreSQL and Redis data use named volumes. `docker compose down` preserves those volumes; `docker compose down -v` removes them.

The API is available at `http://localhost:8000` and its interactive documentation at `http://localhost:8000/docs`. `GET /health` returns HTTP 200 when the API and database are available, or HTTP 503 when the database cannot be reached. The response does not include connection details.

The demonstration notification task retries transient failures at most three times with exponential backoff, up to 60 seconds. Permanent errors are logged and are not retried. Redis outages are logged, and task publishing fails instead of reporting a task as queued. See [the resilience pattern](../../docs/architecture/background-task-resilience.md) for retry, failure, and idempotency details.

To run the API image outside Compose, provide a reachable PostgreSQL `DATABASE_URL`:

# FastAPI Backend Container

Start the API and PostgreSQL using Docker Compose from the repository root:

```sh
docker compose up --build
```

Set `POSTGRES_PASSWORD` in the shell or a local `.env` file before starting Compose. If the password contains URL-reserved characters, URL-encode it because Compose also uses it in `DATABASE_URL`. Compose waits for PostgreSQL to accept connections before starting the API and checks `GET /health` for API readiness.

Validate the Compose file without starting containers by setting the required database values and a temporary, non-secret password for interpolation:

```sh
POSTGRES_DB=internship_portal POSTGRES_USER=portal POSTGRES_PASSWORD=compose-validation-only docker compose config --quiet
```

In PowerShell, set `$env:POSTGRES_DB = "internship_portal"`, `$env:POSTGRES_USER = "portal"`, and `$env:POSTGRES_PASSWORD = "compose-validation-only"`, run `docker compose config --quiet`, then clear them with `Remove-Item Env:POSTGRES_DB, Env:POSTGRES_USER, Env:POSTGRES_PASSWORD`.

The API is available at `http://localhost:8000`; interactive API documentation is available at `http://localhost:8000/docs`. `GET /health` returns HTTP 200 with `{"status":"healthy","api":"healthy","database":"connected"}` when the database check succeeds. It returns HTTP 503 with `{"status":"unhealthy","api":"healthy","database":"disconnected"}` when `DATABASE_URL` is unset or the database cannot be reached. The response never includes connection details.

To run the image outside Compose, provide a reachable PostgreSQL `DATABASE_URL`:

```sh
python -m pip install -r requirements-dev.txt
python -m ruff check app tests
python -m pytest --cov=app --cov-branch --cov-report=term-missing tests
```

The image installs the hash-locked runtime dependencies from `requirements.lock`, runs as a non-root user, and starts Uvicorn bound to all container interfaces. Regenerate the lock after changing `requirements.txt` with `pip-compile --generate-hashes --output-file requirements.lock requirements.txt` from `src/backend`. The image does not configure production secrets or worker settings.

GitHub Actions validates Compose and builds the backend image on pushes and pull requests. The Docker build uses the repository root as context; `.dockerignore` excludes local environment files, and the Dockerfile copies only `requirements.lock` and `src/backend/app`. Do not add credentials to files copied by the Dockerfile. The Compose deployment currently has no frontend service or frontend Dockerfile, so CI does not build a frontend image.
