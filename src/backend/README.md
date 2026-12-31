# Backend development

From the repository root, copy the example environment file and start the stack:

```sh
cp .env.example .env
docker compose up --build
```

In PowerShell, use `Copy-Item .env.example .env`. The example password is for local development only. If you change it, use a URL-safe value because Compose builds `DATABASE_URL` from the credentials.

Compose starts the FastAPI API, PostgreSQL, Redis, and Celery worker. The API and worker use the same image, built from `src/backend/Dockerfile`. PostgreSQL and Redis data use named volumes. `docker compose down` preserves those volumes; `docker compose down -v` removes them.

The API is available at `http://localhost:8000` and its interactive documentation at `http://localhost:8000/docs`. `GET /health` returns HTTP 200 when the API and database are available, or HTTP 503 when the database cannot be reached. The response does not include connection details.

The demonstration notification task retries transient failures at most three times with exponential backoff, up to 60 seconds. Permanent errors are logged and are not retried. Redis outages are logged, and task publishing fails instead of reporting a task as queued. See [the resilience pattern](../../docs/architecture/background-task-resilience.md) for retry, failure, and idempotency details.

To run the backend checks from `src/backend`, install the development requirements and run:

```sh
python -m pip install -r requirements-dev.txt
python -m ruff check app tests
python -m pytest --cov=app --cov-branch --cov-report=term-missing tests
```

To build the API image directly from `src/backend`, run `docker build -t internship-portal-api .`. The image installs the hash-locked runtime dependencies from `requirements.lock`, runs as a non-root user, and starts Uvicorn on port 8000. Regenerate the lock after changing `requirements.txt` with `pip-compile --generate-hashes --output-file requirements.lock requirements.txt` from this directory.
