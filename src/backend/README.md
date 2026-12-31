# Backend Development Environment

Copy `.env.example` to `.env` at the repository root, then start the backend stack:

```sh
cp .env.example .env
docker compose up --build
```

On PowerShell, use `Copy-Item .env.example .env` for the first step. The example contains a local-only password; use a URL-safe value if you change `POSTGRES_PASSWORD`, since Compose also builds `DATABASE_URL` from it.

Compose starts the FastAPI API, PostgreSQL, Redis, and Celery worker on its private network. The API and worker use the same backend image and receive PostgreSQL and Redis URLs through environment variables. PostgreSQL and Redis data use named volumes; `docker compose down` stops and removes containers but preserves the data. Use `docker compose down -v` only when you intend to delete that data.

The API is available at `http://localhost:8000`; interactive API documentation is available at `http://localhost:8000/docs`. `GET /health` returns HTTP 200 with `{"status":"healthy","api":"healthy","database":"connected"}` when the database check succeeds. It returns HTTP 503 with `{"status":"unhealthy","api":"healthy","database":"disconnected"}` when `DATABASE_URL` is unset or the database cannot be reached. The response never includes connection details.

Background tasks run in the Celery worker. The demonstration notification task retries transient failures at most three times with exponential backoff (up to 60 seconds); permanent errors are logged and not retried. Redis outages are logged, and task publishing fails rather than reporting a task as queued. See [the resilience pattern](../../docs/architecture/background-task-resilience.md) for retry, failure, and idempotency details. Run backend tests from this directory with `python -m pytest tests`.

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
docker build -t internship-portal-api .
docker run --rm -p 8000:8000 -e DATABASE_URL="postgresql://user:password@host:5432/database" internship-portal-api
```

The image installs the hash-locked runtime dependencies from `requirements.lock`, runs as a non-root user, and starts Uvicorn bound to all container interfaces. Regenerate the lock after changing `requirements.txt` with `pip-compile --generate-hashes --output-file requirements.lock requirements.txt` from `src/backend`. The image does not configure production secrets or worker settings.

GitHub Actions validates Compose and builds the backend image on pushes and pull requests. The Docker build uses the repository root as context; `.dockerignore` excludes local environment files, and the Dockerfile copies only `requirements.lock` and `src/backend/app`. Do not add credentials to files copied by the Dockerfile. The Compose deployment currently has no frontend service or frontend Dockerfile, so CI does not build a frontend image.
