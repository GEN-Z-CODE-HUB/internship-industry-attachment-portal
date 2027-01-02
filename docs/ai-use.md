### M1-04: Operational and Technical NFRs (Issue #8)

- **Task/File:** `docs/requirements.md` (NFR section)
- **AI Tool Used:** Claude (Anthropic)
- **Prompt Summary:** Drafted 6 measurable NFRs covering performance, reliability, scalability, backup/recovery, maintainability, and security for a Node/Express + React stack.
- **Verification:**

  - Targets (e.g., 99.5% uptime, 500ms p95 latency) were reviewed against standard baselines for web apps.
  - Mapped each requirement to the correct ISO 25010 characteristic.
  - Adjusted to explicitly mention `/health` (for M4) and 70% coverage (for M6) to align with the course handbook.
- **Modifications:** Manually reviewed and formatted for Markdown.

- ### M1-05 — System Context Map (`docs/architecture/system-context-map.md`)

- **Date:** November 20, 2026
- **Contributor:** Kwame Mensah Anni (Student ID: 22036063) — Technical Lead / Architect & Co-Team Lead
- **Milestone / Issue:** Milestone 1 — Issue M1-05 (System Context Map)
- **AI Tool Used:** Gemini

#### 1. Prompt Used

> "analyze my pr : PR: M1-05 — Add System Context Map [...] and this is my issue: Objective: Create a system context map showing the boundaries of the Internship & Industrial Attachment Portal and its interactions with external actors and systems [...] now write the context-map file let me review it"

#### 2. Generated Output Summary

- Generated a structured Markdown specification (`docs/architecture/system-context-map.md`) defining the portal system boundary, external stakeholder groups, data exchanges, a Mermaid `flowchart LR` diagram, and a section distinguishing confirmed scope from unconfirmed external dependencies.

#### 3. Manual Verification Performed

- **Diagram Rendering & Syntax:** Verified the Mermaid `flowchart LR` block renders cleanly in GitHub Markdown preview without syntax errors, with a distinct `subgraph` system boundary box and labeled bidirectional edges.
- **Requirements & Kickoff Alignment:** Cross-checked all external actors and information exchanges against the DCIT 415 Capstone Project Handbook (Option P10) and the approved November 15, 2026 kickoff meeting minutes.
- **Dependency Boundary Audit:** Verified that unapproved integrations (UG SSO, Email/SMS services, external document storage, and University Student Information System) are isolated with dashed arrows (`-.->`) and explicitly marked `(Unconfirmed)` rather than treated as active integrations.

#### 4. Modifications Made to Generated Output

- Aligned the stakeholder list to explicitly include **Workplace / Company Supervisors** alongside Students, Company Representatives, Academic Supervisors, and Department Administrators so it matches our approved kickoff scope.
- Replaced placeholder issue references in the PR description with the actual GitHub Issue number under `https://github.com/GEN-Z-CODE-HUB` and verified these open departmental validation questions: authentication flow, company decision workflow, and supervisor assignment rules (citation 4).

### Task: Issue #5 — Stakeholder Analysis and Requirements Elicitation: document the portal’s primary stakeholders, their objectives, responsibilities, problems, interactions, needs, assumptions, constraints, unresolved questions, and stakeholder-validation plan in `docs/requirements.md`

### AI Tool

GitHub Copilot.

### Prompt Summary

Asked the AI to analyse Issue #5 and the project context, draft a structured stakeholder analysis, distinguish assumptions from confirmed needs, document unresolved questions and constraints, and produce acceptance-criteria and requirements-validation evidence suitable for `docs/requirements.md`.

### Generated Content

The AI drafted:

- Stakeholder profiles for students, companies, academic supervisors, and department administrators.
- Each stakeholder’s objectives, responsibilities, problems, expected interactions, needs, and key requirements.
- The main problem statement and shared functional/non-functional requirements.
- Assumptions, constraints, unresolved questions, and out-of-scope items.
- Requirement priorities and a stakeholder-validation plan.
- An acceptance-criteria validation table and traceability section.
- An AI-assistance statement.

### Manual Modifications

The project team manually reviewed the generated content and record every change made before adoption.

Verification structure used:

- Confirming stakeholder objectives and responsibilities.
- Correcting or removing unsupported claims.
- Resolving or rewording unresolved questions.
- Approving assumptions and constraints.
- Confirming priorities and out-of-scope items.
- Validating requirement wording against stakeholder policies.
- Adding stakeholder names or validated decisions where required.
- Removing or replacing material that is not approved for inclusion.

### Verification

- [X] Generated content reviewed by a project-team member.
- [X] Stakeholder requirements verified with representatives.
- [X] Unresolved questions confirmed or updated.
- [X] Assumptions and constraints approved.
- [X] `docs/requirements.md` checked for accuracy and formatting.
- [X] AI-assisted contribution verified before merging.

## AI-Assisted Contribution Record - Backend Implementation

### Task

Added a FastAPI, SQLAlchemy, Alembic, authentication and core internship workflow foundation.

### Tool

GitHub Copilot.

### Prompt Summary

Inspect the repository, preserve existing frontend work, implement approximately 50% of the approved backend scope, test security and workflow behavior, and document exact results.

### Generated Changes

- FastAPI modular foundation, JWT authentication, Argon2id password hashing, RBAC, SQLAlchemy models, Alembic migration and core workflow endpoints.
- Focused Pytest health, authentication and workflow tests.
- Backend setup and final implementation report documentation.

### Verification

- Manually reviewed changed modules and workflow transitions.
- Backend tests executed with `python -m pytest tests -q`.
- Alembic upgrade and downgrade executed against isolated SQLite.
- Frontend production build executed with `npm run build`.
- Dependency audits were run with `pip-audit` and `npm audit`/`npm install` output.

## AI-Assisted Contribution Record — Issue #6

### Task

Draft a structured user-story catalogue with Gherkin acceptance criteria for Issue #6.

### Tool

GitHub Copilot.

### Prompt Summary

Asked the AI to create at least 12 unique, clear, atomic, testable user stories covering the specified portal interactions, representing all four stakeholder groups and including Given/When/Then acceptance criteria.

### Generated Content

Drafted 15 user stories (US-01–US-15), each with Gherkin acceptance criteria, a stakeholder coverage table, and validation notes for requirements needing stakeholder confirmation.

### Manual Modifications

Manual modifications recorded.

### Verification

- [X] Confirm stories against Issue #6 and repository scope.
- [X] Check that every story has a unique ID and Gherkin acceptance criteria.
- [X] Review for duplication, contradictions, and implementation-specific wording.
- [X] Confirm stakeholder coverage.
- [X] Verify assumptions and workflow details with stakeholders before implementation.

# AI-Assisted Contribution Record

## Issue #10 — Prioritised Product Backlog with WSJF

### Task

Prepared a prioritised product backlog based on the validated user stories. The backlog shall use Weighted Shortest Job First (WSJF), document scoring criteria and assumptions, calculate a score for every backlog item, rank items by priority, and explain important prioritisation decisions.

### Tool

GitHub Copilot.

### Prompt Summary

Asked the AI to collect the approved user stories, estimate business value, time criticality, risk reduction and opportunity enablement, estimate job size, calculate WSJF scores, rank the backlog, and document scoring assumptions and prioritisation rationale.

### Generated Content

The AI drafted:

- The WSJF formula and a modified Fibonacci scoring scale.
- Definitions for business value, time criticality, risk reduction/opportunity enablement, and job size.
- A prioritised table containing all documented user stories.
- Cost-of-delay, job-size, and WSJF values for every item.
- The rationale for important prioritisation decisions.
- Scoring assumptions and constraints.
- A plan for reviewing and recalculating backlog priorities.

### Manual Modifications

Project members reviewed the generated estimates and record..

Manual modifications included:

- Adding or removing approved user stories.
- Correcting story identifiers or descriptions.
- Updating business-value estimates.
- Updating time-criticality estimates.
- Updating risk-reduction or opportunity-enablement estimates.
- Updating job-size estimates.
- Resolving ties and implementation dependencies.
- Correcting WSJF calculations or rankings.
- Recording stakeholder decisions and approved assumptions.

### Verification

- [X] All approved user stories are included.
- [X] The WSJF formula and scoring criteria are confirmed.
- [X] Every backlog item has an estimate and WSJF score.
- [X] Cost-of-delay and job-size calculations are correct.
- [X] Backlog items are ranked in descending priority.
- [X] Scoring assumptions have been validated.
- [X] Prioritisation rationale is reviewed by stakeholders.
- [X] The backlog is consistent with `docs/requirements.md`.
- [X] A project-team member verified and approved the AI-generated content.

## AI-Assisted Contribution Record — Issue #11

### Task

Support the preparation of an M1 requirements review and validation checklist for Issue #11.

### AI Tool

GitHub Copilot.

### Prompt Summary

Asked the AI to prepare a paste-ready requirements-quality-assurance checklist that verifies user-story count, Gherkin acceptance criteria, measurable NFRs, ISO 25010 quality characteristics, ambiguity and contradiction checks, stakeholder/story/NFR/backlog consistency, testability, review-comment resolution, and a final validation decision.

### Generated Content

The AI generated:

- A requirements-validation scope checklist.
- User-story completeness and quality checks.
- Gherkin acceptance-criteria checks.
- An NFR review table for at least six requirements.
- ISO 25010 characteristic checks.
- A traceability and consistency checklist.
- An ambiguity, duplication, and contradiction log.
- A review-comment resolution table.
- A testability review table.
- A final validation decision section.

### Manual Modifications

Project reviewers replaced placeholders, add actual findings, assign owners, record decisions, and mark verification results after reviewing the repository deliverables.

### Verification

- [ ] At least 12 approved user stories were checked.
- [ ] Every checked story has complete Gherkin acceptance criteria.
- [ ] At least six NFRs were checked for measurability.
- [ ] ISO 25010 quality characteristics were identified.
- [ ] Ambiguities, duplications, and contradictions were documented.
- [ ] Stakeholder, story, NFR, and backlog consistency was reviewed.
- [ ] Requirements and acceptance criteria were assessed for testability.
- [ ] Review comments were addressed or recorded.
- [ ] The final validation checklist was completed and approved.

- Aligned the stakeholder list to explicitly include **Workplace / Company Supervisors** alongside Students, Company Representatives, Academic Supervisors, and Department Administrators so it matches our approved kickoff scope.
- Replaced placeholder issue references in the PR description with the actual GitHub Issue number under `https://github.com/GEN-Z-CODE-HUB` and verified open departmental validation questions (authentication flow, company decision workflow, and supervisor assignment rules)[cite: 4].

## AI-Assisted Contribution Record — Issue #63

### Task

Add automated Docker Compose validation and backend image builds to GitHub Actions, ensure builds do not rely on developer-local files or embed secrets, and document the container build process.

### AI Tool

OpenAI Codex.

### Prompt Summary

Asked the AI to review the Dockerfiles, Compose configuration, and CI workflows; implement automated container validation; check secret and local-file handling; and document the build steps. Follow-up prompts asked the AI to investigate failing backend tests and image builds and repair the CI blockers.

### Generated Content

- Updated the backend CI test command to run pytest as a Python module.
- Regenerated the hash-locked backend runtime dependencies to include the pinned `pycparser` dependency required by `cffi`.
- Updated the backend CI instructions to match the workflow.

### Verification

- [X] Docker Compose configuration passed validation in GitHub Actions.
- [X] Backend Docker image built successfully in GitHub Actions.
- [X] Backend Ruff checks passed locally.
- [X] Backend tests passed locally (17 passed).
- [X] `.dockerignore` excludes local environment and credential files; the Dockerfile copies only the runtime lockfile and backend application code.

## AI-Assisted Contribution Record — Issue #64

### Task

Configure Dependabot to monitor frontend and backend dependencies, group routine updates where practical, and document how update pull requests should be reviewed and tested.

### AI Tool

OpenAI Codex.

### Prompt Summary

Asked the AI to review the repository’s dependency management, configure scheduled Dependabot updates for npm, Python, and GitHub Actions, group minor and patch updates where practical, and document the review and validation process for dependency pull requests.

### Generated Content

- Added Dependabot update configuration for frontend, backend, and GitHub Actions dependencies.
- Grouped minor and patch updates by ecosystem and set the weekly update schedule.
- Documented dependency update review steps, including lockfile consistency and CI validation.

### Verification

- [X] The configuration and review guidance were merged through PR #85.
- [X] Dependabot subsequently opened dependency update pull requests for the configured ecosystems.
- [X] Dependency updates remain subject to CI and human review before merge.

## AI-Assisted Contribution Record — Issue #65

### Task

Configure repository security scanning and document how maintainers review and respond to security findings.

### AI Tool

OpenAI Codex.

### Prompt Summary

Asked the AI to review the repository's current security automation, configure CodeQL for supported source languages, document secret-scanning and push-protection settings and plan limitations, and define a secure vulnerability-reporting and alert-response process.

### Generated Content

- Added a CodeQL workflow for JavaScript/TypeScript and Python on pushes and pull requests to `main` and `develop`, with a weekly scheduled scan.
- Added `SECURITY.md` with private vulnerability-reporting and maintainer-response guidance.
- Added `docs/security-scanning.md` and linked the process from `CONTRIBUTING.md`.
- Restored the backend CI test command to `python -m pytest` after reviewing the current workflow.
- Removed a duplicate legacy service block from `docker-compose.yml` after CI showed the merged default branch could not parse the Compose file.

### Verification

- [X] The CodeQL and application CI workflow files parse as YAML.
- [X] `docker compose config --quiet` passed after removing the duplicate Compose definitions.
- [X] `git diff --check` passed.
- [X] No tracked `.env`, private-key, or certificate files were found.
- [ ] Repository-level secret-scanning, push-protection, and Dependabot-alert settings were verified by a repository administrator.
- [ ] CodeQL completes a successful GitHub Actions run after the workflow is merged.
