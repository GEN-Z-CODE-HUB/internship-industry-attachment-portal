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
- Replaced placeholder issue references in the PR description with the actual GitHub Issue number under `https://github.com/GEN-Z-CODE-HUB` and verified open departmental validation questions (authentication flow, company decision workflow, and supervisor assignment rules)[cite: 4].

### Task: Issue #5 — Stakeholder Analysis and Requirements Elicitation: document the portal’s primary stakeholders, their objectives, responsibilities, problems, interactions, needs, assumptions, constraints, unresolved questions, and stakeholder-validation plan in `docs/requirements.md`.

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

### M2-01: C4 Level 1 System Context Diagram (Issue #22)

- **Task/File:** `docs/architecture/c4-level-1.md`
- **AI Tool Used:** GitHub Copilot
- **Prompt Summary:** Asked the AI to convert the approved stakeholder and requirements context into a C4 Level 1 system context diagram, identify actors and external systems, distinguish confirmed scope from proposed integrations, and document assumptions and unresolved questions.
- **Generated Output:** Drafted the system boundary, five-actor context model, Mermaid C4-style diagram, information-exchange table, confirmed/proposed integration distinctions, assumptions, unresolved questions and team-review checklist.
- **Manual Verification:**
  - Compared the actor list against the stakeholder analysis and existing context-map documentation.
  - Removed unsupported claims about completed stakeholder approval.
  - Marked unconfirmed university, document-storage and notification integrations as proposed.
  - Checked actor responsibilities against the requirements in `docs/requirements.md`.
  - Verified Mermaid syntax and Markdown formatting.
  - Confirmed that the diagram is a Level 1 context diagram rather than a Level 2 container diagram.
- **Modifications:** Added explicit review status, clarified unresolved questions and separated confirmed requirements from proposed external dependencies.

## AI-Assisted Contribution Record — Issue #23: C4 Level 2 Container Architecture

### Task

Draft `docs/architecture/c4-level-2.md` for Issue #23, including the C4 Level 2 container diagram and the technology, communication, storage, security and scalability explanations.

## AI-Assisted Contribution Record — Issue #25: Architecture Decision Records

### Task

Draft three proposed Architecture Decision Records for the technology stack, application architecture style, and database choice in `docs/adr/`.

### AI Tool

GitHub Copilot.

### Prompt Summary

Asked for a repository-grounded C4 Level 2 architecture draft based on the project context map, requirements, non-functional requirements, proposed technology stack and modular monolith direction.

### Generated Content

The AI drafted:

- A proposed C4 Level 2 container diagram using Mermaid.
- Major-container responsibility descriptions.
- Technology justifications.
- Communication paths and data exchanges.
- Data-storage responsibility boundaries.
- Security, privacy, scalability and maintainability considerations.
- Alternative architecture and container decisions.
- Requirements traceability and a team-review checklist.

### Manual Modifications

I reviewed the draft. Recorded every change made to container names, technologies, communication paths, storage responsibilities or team decisions.

### Verification

- [ ] Compared the architecture with `docs/architecture/context-map.md`.
- [ ] Compared the architecture with the functional requirements and user stories.
- [ ] Checked that it covers NFR-01 through NFR-06.
- [ ] Confirmed that the diagram follows C4 Level 2 conventions.
- [ ] Confirmed that external integrations remain clearly marked as unconfirmed.
- [ ] Verified that PostgreSQL is identified as the system of record.
- [ ] Verified that object-storage, Redis and worker responsibilities are clearly separated.
- [ ] Confirmed that no security decisions are represented as already approved.
- [ ] Reviewed Mermaid syntax in GitHub preview.
- [ ] Presented the proposed architecture to the team.
- [ ] Recorded team decisions and reviewer names before final integration.
  Compare alternatives, explain decision criteria and trade-offs, recommend options consistent with the README and existing requirements, and clearly identify decisions that still require team review.

### Generated Content

Drafted:

- `docs/adr/ADR-001-technology-stack.md`
- `docs/adr/ADR-002-architecture-style.md`
- `docs/adr/ADR-003-database-choice.md`

The drafts describe alternatives, qualitative comparisons, recommendations, consequences, risks, mitigations, and follow-up review checks.

### Manual Modifications

Reviewed the drafts. Recorded any changes made to the alternatives, recommendations, project assumptions, or wording.

### Verification

- [ ] Checked the drafts against Issue #25 and its acceptance criteria.
- [ ] Compared the recommendations with the repository README and requirements.
- [ ] Confirmed that no team discussion or approval is represented as completed.
- [ ] Verified technical statements and references before submission.
- [ ] Discussed the recommendations with the project team.
- [ ] Recorded the team's decisions, reviewers, and review date in the ADRs.
- [ ] Reviewed all final files before opening the pull request.

## AI Usage Record — M2-03: C4 Level 3 Component Architecture

**Task:** Design C4 Level 3 Component Architecture
**Issue:** M2-03
**AI tool:** ChatGPT (OpenAI)

### 1. Prompt

Identify logical components, defining component responsibilities, documenting interactions, establishing security boundaries, and prepare the Markdown documentation for my review.

### 2. AI-Generated Output

ChatGPT assisted in drafting:

- The Mermaid C4 Level 3 component diagram.
- Component descriptions and responsibilities.
- Component interactions and business workflows.
- Data ownership and persistence boundaries.
- Security and authorisation considerations.
- Technology and integration mapping.
- Error handling, reliability, and testability considerations.
- Requirements traceability and outstanding architectural decisions.

### 3. Review and Verification

The generated architecture was reviewed against the project's agreed technology stack, requirements, existing Level 2 architecture, and confirmed stakeholder workflows.

The following project-specific decisions were explicitly applied during review:

- FastAPI and Python 3.11+ are used as the agreed backend stack.
- The architecture follows a modular monolith approach.
- Company Representative is the only company-side role.
- University Supervisor confirms or rejects company registrations and prepares and submits reports.
- University Administrator has read-only access to submitted reports.
- Application acceptance, interview scheduling, interview outcome, and formal placement are separate workflow stages.
- Formal placement is a distinct action performed by the Company Representative after a successful interview.
- Unconfirmed logbook review permissions and external integrations are not presented as established requirements.

## AI Usage Record — M2-05: Quality-Attribute Scenarios

**Task:** Identify and Develop Quality-Attribute Scenarios
**Issue:** M2-05 (#26)
**AI tool:** ChatGPT (OpenAI)
**Purpose:** Requirements analysis, architecture research, and documentation assistance.

### 1. Prompt

Analyze the non-functional requirements and translating them into measurable quality-attribute scenarios.

- Identifying relevant quality attributes.
- Structuring scenarios using source, stimulus, environment, artifact, response, and response measure.
- Researching architectural implications.
- Developing realistic portal-specific scenarios.
- Mapping scenarios to existing non-functional requirements.
- Identifying additional quality targets requiring team validation.

### 2. AI-Generated Output

AI assistance was used to prepare:

- Performance efficiency scenarios.
- Reliability, availability, and recovery scenarios.
- Security scenarios.
- Usability and accessibility scenarios.
- Maintainability scenarios.
- Scalability scenarios.
- Acceptance-target summary.
- Architectural implications and verification methods.
- Requirements traceability and outstanding questions.

### 3. Review and Verification

The generated documentt was reviewed against the revised requirements document, particularly Section 6 containing NFR-01 through NFR-06.

The existing measurable targets were retained:

- p95 response time of 500 ms for standard reads.
- p95 response time of 1,000 ms for complex report/dashboard queries.
- 99.5% monthly availability during defined university operating hours.
- Support for up to 500 concurrent virtual users with CPU below 70%.
- Daily database backups, RPO of 24 hours or less, and RTO of 2 hours or less.
- At least 70% domain-code branch coverage.
- Server-side role-based access control and secure authentication.

### 4. Modifications and Limitations

Additional usability, accessibility, background-task, and permission-testing criteria were identified as proposed targets because the requirements document does not specify numerical acceptance criteria for every quality attribute.

## AI-Assisted Contribution Record — Issue #27: System Availability Estimate

### Task

Prepared `docs/architecture/availability-estimate.md` for M2-06, covering availability concepts, the 99.5% target, monthly and operating-hour downtime calculations, measurement period, critical components, external dependencies, failure scenarios, recovery, redundancy, monitoring, assumptions, and limitations.

### AI Tool

GitHub Copilot.

### Prompt Summary

Draft a repository-grounded availability estimate using the existing requirements and architecture documents, and to align the work with the issue acceptance criteria and contribution guide.

### Generated Content

The AI drafted:

- A 99.5% monthly availability proposal for university operating hours.
- A monthly operating-hour downtime estimate.
- Availability measurement methodology and a 5-minute `/health` check.
- Critical components and external dependency analysis.
- Failure scenarios and recovery requirements.
- RPO, RTO, backup, redundancy, and monitoring considerations.
- Assumptions, limitations, team-review questions, and acceptance criteria.

### Manual Modifications

This document was reviewed to check and change the target, measurement window, downtime calculations, component list, and recovery assumptions.

### Verification

- [ ] Compared the estimate with NFR-02 and NFR-04 in `docs/requirements.md`.
- [ ] Verified the 99.5% operating-hour downtime calculation.
- [ ] Confirmed the measurement period and planned-maintenance policy.
- [ ] Reviewed critical components and external dependencies against the C4 and context documents.
- [ ] Verified backup, RPO, RTO, monitoring, and recovery statements.
- [ ] Added or corrected any team decisions that differ from the draft.
- [ ] Checked Markdown formatting and relative file references.
- [ ] Presented the estimate to the team for discussion.

## AI-Assisted Contribution Record — Issue #28: Coding Standards and Quality Tooling

### Task

Prepare the M3-01 coding standards contribution for Issue #28:

- Document frontend and backend conventions.
- Select and configure linting and formatting tools.
- Add documented commands for code-quality checks.
- Ensure the guidance matches the repository's current structure.

### AI Tool

GitHub Copilot.

### Prompt Summary

Asked GitHub Copilot to draft repository-grounded coding standards for React, TypeScript, and FastAPI/Python, including naming conventions, file organisation, component structure, error handling, documentation, linting, formatting, testing, and pull-request workflows.

### Generated Content

AI assistance was used to prepare:

- `docs/CODING_STANDARDS.md`.
- ESLint and Prettier configuration guidance.
- npm scripts for frontend linting, formatting, and type checking.
- Ruff and optional Mypy/Pytest configuration.
- Backend formatting and lint commands.
- Pull-request and CI verification instructions.
- Security, testing, exception, and documentation practices.

### Manual Review and Modifications

Before submission, the team verified the following:

- Verify that no frontend or backend implementation files have been overlooked.
- Confirm that proposed package names and scripts match the final project structure.
- Ensure only supported ESLint configuration syntax is committed.
- Validate that Ruff and Prettier settings are compatible with the repository.
- Remove or adjust instructions that do not correspond to the implemented codebase.
- Test every documented command locally.
- Record the actual configuration files and versions added.

### Verification

- [ ] `docs/CODING_STANDARDS.md` contains the required standards.
- [ ] Frontend linting and formatting tools are configured.
- [ ] Backend linting and formatting tools are configured.
- [ ] npm scripts are documented and execute successfully.
- [ ] Backend commands execute without configuration errors.
- [ ] Existing placeholders and source structure are handled appropriately.
- [ ] Documentation is readable and technically accurate.
- [ ] AI-generated content was reviewed before submission.

## AI-Assisted Contribution Record — Issue #32: M3 Code-Quality Readiness

### Task

Consolidate and verify M3 code-quality evidence, document outstanding acceptance criteria, and prepare a completion-readiness summary.

### AI Tool

GitHub Copilot.

### Prompt Summary

Asked for a repository-grounded audit of the M3 deliverables using Issue #32 and the repository contribution guidance; the audit must not mark items complete without repository or review evidence.

### Generated Content

Prepared `docs/M3-CODE-QUALITY-SUMMARY.md` with deliverable status, evidence, limitations, and outstanding actions. Updated the static-analysis report to describe the current CI workflow accurately.

### Manual Review and Verification

- Checked the current `develop` tree for source, test, dependency, lint, and formatting files.
- Checked the status of the coding-standards and technical-debt pull requests and searched for a refactoring pull request.
- Recorded unresolved stack guidance and missing review evidence as blockers rather than completed work.
- [ ] Project team reviews the M3 summary and confirms the remaining actions.

## AI-Assisted Contribution Record — Issue #30: Technical Debt Register

### Task

Review the repository for technical debt and document each evidenced item with its location, priority, impact, remediation, and immediate/deferred disposition in `docs/TECHNICAL_DEBT_REGISTER.md`.

### AI Tool

GitHub Copilot.

### Prompt Summary

Asked for a repository-grounded technical-debt review for Issue #30, using `CONTRIBUTING.md` and the Issue #29 static-analysis report, without claiming source-level findings where no application code exists.

### Generated Content

Drafted the technical-debt register, including the conflicting backend stack guidance, missing implementation and executable tests, incomplete CI validation, absent container/dependency setup, and observed documentation defects.

### Manual Review and Verification

- Checked the current tracked source, test, dependency, container, and workflow files.
- Cross-checked stack claims against the README, ADR-001, and coding standards.
- Confirmed that the CI workflow now contains optional SonarCloud and conditional Radon steps, correcting the older report's description.
- Did not infer duplication, complexity, runtime error-handling, or dependency findings without source/dependency files.
- [ ] Project member reviews and approves the debt priorities and remediation order.

## AI-Assisted Contribution Record — M4-01: FastAPI Backend Dockerfile

### Task

Create a Docker image for the FastAPI backend and provide the minimal runnable backend scaffold needed to verify the container entrypoint.

### AI Tool

GitHub Copilot.

### Prompt Summary

Asked to implement the M4-01 FastAPI backend Dockerfile on `develop`, following repository contribution guidance.

### Generated Content

Added a root Dockerfile and Docker build-context exclusions, pinned backend runtime and development requirements, a minimal FastAPI app with a health endpoint, a focused health test, and backend build/run instructions.

### Manual Review and Verification

- Confirmed the repository architecture identifies FastAPI/Python 3.11+ for the API.
- Ran Python compilation and the backend health endpoint test successfully.
- Docker tooling was unavailable in the environment, so an image build and container smoke test could not be run.
