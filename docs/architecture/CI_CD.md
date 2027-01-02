
# Continuous Integration and Continuous Delivery (CI/CD)

## 1. Overview

The project uses GitHub Actions to automatically validate frontend and backend code whenever changes are pushed or pull requests are opened against the `main` or `develop` branches.

## 2. Workflow Files

The GitHub Actions workflows are stored in:

`.github/workflows/`

- `application-ci.yml` – Frontend and backend validation.
- `ci.yml` – Existing static analysis workflow.

## 3. Workflow Triggers

The application CI workflow runs on:

- Pushes to `main` and `develop`.
- Pull requests targeting `main` and `develop`.

## 4. Frontend CI

The frontend job performs:

1. Repository checkout.
2. Node.js environment setup.
3. Dependency installation using `npm ci`.
4. Frontend linting using Biome.
5. TypeScript validation and production build using `npm run build`.

## 5. Backend CI

The backend job performs:

1. Repository checkout.
2. Python environment setup.
3. Dependency installation.
4. Python linting using Ruff.
5. Automated testing using Pytest.
6. Test coverage generation using pytest-cov.

## 6. Coverage Reports

Backend test coverage is generated in two formats:

- Terminal coverage summary.
- XML coverage report.

The XML report is uploaded to GitHub Actions as an artifact named `backend-coverage-report`.

## 7. Failure Handling

A failed linting, type-checking, build, or test command causes the corresponding GitHub Actions job to fail.

This prevents unsuccessful validation from being reported as a successful CI run.

## 8. Running Checks Locally

### Frontend

```bash
npm ci
npx --yes @biomejs/biome@2.3.11 lint src
npm run build
```

### Backend

```bash
cd src/backend

python -m pip install -r requirements-dev.txt
python -m pip install ruff pytest-cov

ruff check app tests

python -m pytest \
  --cov=app \
  --cov-branch \
  --cov-report=term-missing \
  --cov-report=xml:coverage.xml \
  tests
```

## 9. Pull Request Requirements

Before merging changes:

- Frontend CI must pass.
- Backend CI must pass.
- All automated tests must pass.
- Coverage reports must be generated.
- Failed checks must be resolved before merging.

## CI Checks

## Workflows

- `.github/workflows/ci.yml` runs conditional Radon analysis and runs SonarCloud when `SONAR_TOKEN` is configured.
- `.github/workflows/application-ci.yml` installs the frontend dependencies and runs the TypeScript/Vite production build. It also installs Ruff and the backend development dependencies, then runs Python linting and the backend tests.

Both workflows run on pushes and pull requests. A successful local run does not prove the GitHub-hosted workflow has passed; record the hosted check result on the pull request.

## Local commands

```sh
npm ci
npm run build

cd src/backend
python -m pip install -r requirements-dev.txt ruff
ruff check app tests
python -m pytest tests -q
```

## Current limits

The frontend has no automated behavior tests. Backend tests cover the `/health` endpoint only. Coverage is not measured or enforced until meaningful product modules and agreed targets are available. SonarCloud requires repository configuration and `SONAR_TOKEN`.
