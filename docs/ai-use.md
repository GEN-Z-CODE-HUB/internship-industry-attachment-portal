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

### M1-06: Prioritize Product Backlog Using WSJF (Issue #10)
- **Task/File:** `docs/requirements.md` (Backlog section)
- **AI Tool Used:** Claude (Anthropic)
- **Prompt Summary:** Drafted 6 representative user stories and calculated WSJF scores based on standard agile prioritization principles.
- **Verification:** 
  - Reviewed the WSJF formula to ensure Cost of Delay (BV+TC+RR) is correctly divided by Job Size.
  - Validated that the reasoning aligns with the project scope (Auth and Posting are highest priority).
  - Checked that the Fibonacci sequence was used for Job Sizing.
- **Modifications:** Manually formatted the Markdown table and adjusted the reasoning to align with the DCIT 415 capstone requirements.