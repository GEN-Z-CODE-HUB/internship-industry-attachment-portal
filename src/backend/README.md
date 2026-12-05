# FastAPI Backend Container

Build the backend image from the repository root:

```sh
docker build -t internship-portal-api .
```

Run the API on `http://localhost:8000`:

```sh
docker run --rm -p 8000:8000 internship-portal-api
```

The health endpoint is available at `http://localhost:8000/health`. Interactive API documentation is available at `http://localhost:8000/docs`.

The image installs the pinned backend requirements, runs as a non-root user, and starts Uvicorn bound to all container interfaces. This initial scaffold does not configure a database, secrets, or production worker settings.
