# CI Checks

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
