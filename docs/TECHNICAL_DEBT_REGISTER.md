# Technical Debt Register

- **Issue:** #30 — M3-03: Identify and Document Technical Debt
- **Reassessed:** 2026-12-28
- **Baseline:** `develop` at `38c43e4` (`clean-errors`)

## Summary

The repository now contains a React/Vite demonstration frontend, a FastAPI health endpoint, a Docker image and Compose setup, and three executable backend health tests. The frontend still uses demonstration data and preview accounts. There is no product API for authentication, opportunities, applications, placements, logbooks, or reports.

## Register

| ID | Finding | Priority | Recommended action | Status |
|---|---|---:|---|---|
| TD-01 | Product UI screens are not connected to persistent backend workflows. | High | Agree and implement API contracts in vertical slices, starting with authentication and opportunity discovery. | Open |
| TD-02 | Backend test coverage is limited to database-aware health behavior; there are no frontend or end-to-end tests. | High | Add focused tests alongside each product API and UI flow. Define coverage targets before enforcing a threshold. | Open |
| TD-03 | CI currently contains optional SonarCloud and conditional Radon jobs, but no frontend build or backend test job. | High | Add required frontend build and backend lint/test jobs; verify them on a pull request. | In progress |
| TD-04 | The README and milestone documents still describe planning-only or pre-implementation repository states. | Medium | Keep status and evidence aligned with the current branch and distinguish implemented prototypes from product features. | In progress |
| TD-05 | Authentication and authorization are not implemented in the backend. Frontend preview accounts are not real accounts. | High | Implement server-side identity, role checks, secure session/token handling, and corresponding tests before using real user data. | Open |
| TD-06 | Documents, notifications, logbook review, evaluations, and production reporting are not implemented. | Medium | Resolve requirements and build each confirmed workflow as a separate issue. | Open |
| TD-07 | The test strategy and threat-model evidence are incomplete for the current implementation. | Medium | Document current checks and add threat analysis before handling personal data. | Open |

## Review limits

This register reflects repository contents on the baseline above. It does not claim that CI or the container stack has passed in a hosted environment. The current backend is a prototype and must not be treated as production-ready.
