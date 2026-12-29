# Test Strategy

## Current baseline

- Backend: `pytest` tests exercise healthy, unavailable, and unconfigured database behavior for `GET /health`.
- Frontend: TypeScript checking and a production Vite build are the current automated checks; there are no frontend behavior tests yet.
- Containers: Compose readiness checks wait for PostgreSQL and probe the API health endpoint. Container startup should also be verified in a local Docker environment.

## Checks for each change

1. Run the frontend production build for frontend changes.
2. Run backend tests and Ruff for backend changes.
3. Add tests for validation, permissions, persistence, and failure paths with each new API workflow.
4. Add frontend component or browser tests when a real API-backed user flow is introduced.
5. Run the full CI workflow before merging.

## Coverage

Coverage is not currently measured or enforced. The team should confirm the required domain-code coverage target and configure CI after product modules and meaningful tests exist. Do not infer quality from a percentage without checking which behavior the tests cover.

## Data and environment

Use synthetic data. Tests should use isolated database state or mocks and must not depend on real student records, credentials, or external services.
