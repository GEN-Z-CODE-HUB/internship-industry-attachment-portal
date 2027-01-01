# Continuous integration

The **Application CI** workflow runs when commits are pushed to `main` or
`develop`, and when a pull request targets either branch. It has independent
frontend and backend jobs, so a failure identifies which part needs attention.

## Frontend checks

The frontend job installs the lockfile-defined dependencies with `npm ci`,
runs Biome linting, checks TypeScript with `tsc`, and runs the Vite production
build. Each command must succeed for the job to pass.

Run the same checks locally from the repository root:

```sh
npm ci
npm run lint
npm run typecheck
npm run build
```

## Backend checks

The backend job installs `src/backend/requirements-dev.txt`, runs Ruff, and
executes the pytest suite with branch coverage. Pytest prints the coverage
summary in the job log and writes `coverage.xml`, which CI uploads as the
`backend-coverage` artifact for 14 days. A lint or test failure fails the job.

Run the backend checks from `src/backend`:

```sh
python -m pip install -r requirements-dev.txt
ruff check app tests
python -m pytest --cov=app --cov-branch --cov-report=term-missing \
  --cov-report=xml:coverage.xml tests
```

Coverage is reported but does not have a minimum percentage gate yet.

## Dependency update pull requests

Dependabot checks npm dependencies at the repository root, Python requirements
under `src/backend`, and GitHub Actions every Wednesday at 03:00 UTC. Minor and
patch updates are grouped by ecosystem; major updates remain separate so they
can be reviewed and tested on their own. Version update pull requests are
limited to five open requests per ecosystem.

Review each update pull request before merging it:

1. Read the release notes and identify behavior or compatibility changes.
2. For npm updates, confirm `package.json` and `package-lock.json` are consistent.
3. For Python updates, confirm `requirements.txt`, `requirements-dev.txt`, and
   the hash-locked `requirements.lock` are consistent. Regenerate the runtime
   lock from `src/backend` when needed:

   ```sh
   pip-compile --generate-hashes --output-file requirements.lock requirements.txt
   ```

4. Confirm the frontend and backend CI jobs pass. Python changes also need a
   successful backend image build in the Docker CI job.
5. Request the usual code review and merge only after the dependency changes
   and lockfiles are verified. Do not enable automatic merging for dependency
   updates.

GitHub's Dependabot alerts and security update settings are managed separately
from the version schedule in `.github/dependabot.yml`; maintainers should
review those alerts promptly as well.
