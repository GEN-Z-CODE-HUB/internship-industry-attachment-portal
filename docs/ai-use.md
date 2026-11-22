### M1-04: Operational and Technical NFRs (Issue #8)

- **Task/File:** `docs/requirements.md` (NFR section)
- **AI Tool Used:** Claude (Anthropic)
- **Prompt Summary:** Drafted 6 measurable NFRs covering performance, reliability, scalability, backup/recovery, maintainability, and security for a Node/Express + React stack.
- **Verification:**

  - Targets (e.g., 99.5% uptime, 500ms p95 latency) were reviewed against standard baselines for web apps.
  - Mapped each requirement to the correct ISO 25010 characteristic.
  - Adjusted to explicitly mention `/health` (for M4) and 70% coverage (for M6) to align with the course handbook.
- **Modifications:** Manually reviewed and formatted for Markdown.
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
- Aligned the stakeholder list to explicitly include **Workplace / Company Supervisors** alongside Students, Company Representatives, Academic Supervisors, and Department Administrators so it matches our approved kickoff scope.
- Replaced placeholder issue references in the PR description with the actual GitHub Issue number under `https://github.com/GEN-Z-CODE-HUB` and verified open departmental validation questions (authentication flow, company decision workflow, and supervisor assignment rules)[cite: 4].
