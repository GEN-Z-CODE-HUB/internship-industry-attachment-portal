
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
