# FastAPI Backend Container

Start the API and PostgreSQL using Docker Compose from the repository root:

```sh
docker compose up --build
```

Set `POSTGRES_PASSWORD` in the shell or a local `.env` file before starting Compose. If the password contains URL-reserved characters, URL-encode it because Compose also uses it in `DATABASE_URL`. Compose waits for PostgreSQL to accept connections before starting the API and checks `GET /health` for API readiness.

The API is available at `http://localhost:8000`; interactive API documentation is available at `http://localhost:8000/docs`. `GET /health` returns HTTP 200 with `{"status":"healthy","api":"healthy","database":"connected"}` when the database check succeeds. It returns HTTP 503 with `{"status":"unhealthy","api":"healthy","database":"disconnected"}` when `DATABASE_URL` is unset or the database cannot be reached. The response never includes connection details.

To run the image outside Compose, provide a reachable PostgreSQL `DATABASE_URL`:

```sh
docker build -t internship-portal-api .
docker run --rm -p 8000:8000 -e DATABASE_URL="postgresql://user:password@host:5432/database" internship-portal-api
```

The image installs the hash-locked runtime dependencies from `requirements.lock`, runs as a non-root user, and starts Uvicorn bound to all container interfaces. Regenerate the lock after changing `requirements.txt` with `pip-compile --generate-hashes --output-file requirements.lock requirements.txt` from `src/backend`. The image does not configure production secrets or worker settings.

## Local Python setup

From the repository root:

```powershell
python -m pip install -r src/backend/requirements.txt
Set-Location src/backend
python -m pytest tests -q
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Set `DATABASE_URL` to a reachable PostgreSQL database before starting normal application work. For an isolated migration check:

```powershell
$env:DATABASE_URL="sqlite:///./test_migration.db"
alembic upgrade head
alembic downgrade base
Remove-Item -LiteralPath .\test_migration.db -Force
```

The API exposes versioned routes under `/api/v1` and OpenAPI documentation at `/docs` outside production. Authentication uses short-lived bearer access tokens. Accounts are provisioned by an authenticated University Administrator; no default accounts or passwords are installed.
