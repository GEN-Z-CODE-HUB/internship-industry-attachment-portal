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
pytest --cov=app --cov-branch --cov-report=term-missing \
  --cov-report=xml:coverage.xml tests
```

Coverage is reported but does not have a minimum percentage gate yet.
