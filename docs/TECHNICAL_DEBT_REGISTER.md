# Technical Debt Register

- **Issue:** #30 — M3-03: Identify and Document Technical Debt
- **Assessment date:** 2026-12-03
- **Repository state assessed:** `develop` at `32053fe`
- **Related analysis:** [Code Quality Report](./CODE_QUALITY_REPORT.md)

## Summary

The repository is still at the planning and setup stage. There are no frontend or backend implementation files, executable tests, or dependency manifests. Consequently, this review cannot confirm source-level duplication, complex functions, weak runtime error handling, or outdated dependencies. Those are unassessed, not findings of absence.

The current actionable debt is primarily implementation-readiness and documentation consistency. No **Critical** items are assigned: there is no implemented application or production behaviour in this snapshot to assess for critical defects.

## Register

| ID | Item and location | Priority | Impact | Recommended remediation | Timing / status |
|---|---|---|---|---|---|
| TD-01 | **Conflicting backend stack guidance.** [README.md](../README.md#9-technology-stack) and [ADR-001](./adr/ADR-001-technology-stack.md) recommend React/TypeScript with Node.js/Express/TypeScript. [Coding standards](./coding-standards.md) instead specify FastAPI/Python, Ruff, Mypy, and Pytest (Sections 1–3 and 5). ADR-001 is marked Approved but also describes its decision as a recommendation for team consideration, so the approval status is unclear. | High | Developers could scaffold incompatible services, dependencies, tests, and CI. The disagreement increases rework and makes it unclear which standards are authoritative. | Have the team record one approved stack and its status; reconcile the README, ADR, coding standards, architecture documents, and CI before implementation. | **Immediate** — resolve before scaffolding application code. |
| TD-02 | **No frontend or backend implementation.** [src/frontend/set-up.md](../src/frontend/set-up.md) and [src/backend/set-up.md](../src/backend/set-up.md) are setup placeholders; no frontend or backend source files are tracked. | High | There is no application behaviour to deliver or review, and no basis for assessing implementation-level maintainability, reliability, or security. | After TD-01 is resolved, scaffold the selected stack and implement features incrementally with tests and review. | **Immediate** — prerequisite for product development. |
| TD-03 | **No executable test suite or test strategy.** [tests/unit](../tests/unit), [tests/integration](../tests/integration), [tests/feature](../tests/feature), and [tests/e2e](../tests/e2e) contain only placeholder Markdown files. [TEST_STRATEGY.MD](./TEST_STRATEGY.MD) is empty. The coding standards set a target of at least 70% branch coverage for domain code, but no coverage can currently be measured. | High | Regressions and workflow failures will not be detected automatically; future coverage targets cannot be verified. | Establish a test strategy aligned with the selected stack, add focused tests with each feature, and enforce/report the agreed coverage target in CI. | **Immediate** — implement alongside the first feature and require checks before merging application code. |
| TD-04 | **CI does not validate application changes.** [.github/workflows/ci.yml](../.github/workflows/ci.yml) runs SonarCloud only when `SONAR_TOKEN` exists and runs Radon only when Python files are present. It has no application build, lint, type-check, test, or coverage steps. | High | An application change can pass CI without compiling, meeting lint standards, or passing tests. The configured analyses do not replace these checks. | Once the stack is approved, add its build, lint/format, type-check, unit-test, and coverage commands; make required checks fail clearly when they fail. Document SonarCloud token setup and decide how a missing token should be surfaced. | **Immediate** — complete before the first application-code PR is mergeable. |
| TD-05 | **No reproducible container or local service setup.** [Dockerfile](../Dockerfile) and [docker-compose.yml](../docker-compose.yml) are empty placeholders. | Medium | Contributors cannot build or run a shared application environment, and local setup may diverge as services are introduced. | Add a container build and local service configuration after the application structure and required services are agreed. Keep secrets outside committed configuration. | **Deferred** — address with initial application scaffolding. |
| TD-06 | **Dependency health cannot be assessed.** No package manifests, lockfiles, or backend dependency files are tracked. There are therefore no specific outdated or unnecessary dependencies identified by this review. | Low | Once dependencies are added, missing reproducibility and update/vulnerability checks could make builds inconsistent and allow known vulnerable packages to persist. | Add manifests and committed lockfiles for the selected stack, then automate dependency updates and vulnerability checks. | **Deferred** — address when dependencies are introduced. |
| TD-07 | **Unresolved merge-conflict markers in the AI-use record.** [ai-use.md](./ai-use.md) contains `<<<<<<<`, `=======`, and `>>>>>>>` around the Issue #28 record. | Medium | The document contains merge artifacts instead of a clean contribution record, reducing readability and confidence in project history. | Remove the conflict markers while preserving the existing record, and verify the Markdown renders correctly. | **Immediate; resolved in this change.** |
| TD-08 | **Stray text in an architecture traceability row.** [c4-level-2.md](./architecture/c4-level-2.md#12-requirements-traceability) includes `git status` in the “Logbook feedback and evaluations” row. | Low | The traceability table is visibly malformed and may confuse readers about the supporting containers. | Remove the accidental text and review the table row against its adjacent entries. | **Deferred** — documentation cleanup; no runtime effect. |

## Immediate improvement order

1. Resolve TD-01 with a recorded team decision; it determines the implementation and tooling.
2. Scaffold the selected frontend/backend structure and begin addressing TD-02 and TD-03 together.
3. Expand TD-04 so the first application changes receive meaningful automated validation.
4. Resolve TD-07, which is corrected as part of this contribution.

TD-05, TD-06, and TD-08 can be scheduled with implementation setup or routine documentation maintenance as indicated above.

## Review limitations

- The review examined the tracked repository structure, setup placeholders, CI configuration, static-analysis report, coding standards, test strategy, and relevant architecture documents.
- No frontend/backend source, executable tests, package manifests, or lockfiles were present. Complexity, duplication, separation of responsibilities, runtime error handling, and dependency freshness therefore could not be inspected.
- The prior static analysis report records that Radon found no Python functions or classes and that SonarCloud was not executed because hosted credentials/project access were unavailable.
- The CI workflow has since been populated with optional SonarCloud and conditional Radon steps; the absence of application build, lint, test, and coverage checks remains.
