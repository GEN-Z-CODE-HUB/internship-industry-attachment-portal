
# M1 Requirements Review and Validation Checklist

**Issue:** #11 — Requirements Quality Assurance and Validation
**Milestone:** M1 — Requirements Engineering

## 1. Purpose

This checklist verifies that M1 requirements deliverables are complete, consistent, clear, measurable, and testable.

## 2. Scope Reviewed

- [X] Stakeholder analysis
- [X] Functional requirements
- [X] User stories
- [X] Gherkin acceptance criteria
- [X] Non-functional requirements
- [X] Prioritised WSJF backlog
- [X] Assumptions and constraints
- [X] Unresolved questions
- [X] Acceptance-criteria mappings
- [X] Traceability between stakeholders, requirements, stories, and backlog

## 3. User Story Validation

| Check                                                   | Status                             | Evidence / Findings |
| ------------------------------------------------------- | ---------------------------------- | ------------------- |
| At least 12 approved user stories are documented        | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Each story has a unique identifier                      | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Each story follows the stakeholder/value/benefit format | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Every story has Given/When/Then acceptance criteria     | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Acceptance criteria describe observable outcomes        | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Stories are atomic                                      | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Stories are not implementation prescriptions            | [ ] Pass [ ] Fail [ ] Needs review |                     |
| No duplicate or overlapping stories exist               | [ ] Pass [ ] Fail [ ] Needs review |                     |
| No contradictory stories exist                          | [ ] Pass [ ] Fail [ ] Needs review |                     |
| All four stakeholder groups are represented             | [ ] Pass [ ] Fail [ ] Needs review |                     |
| All required Issue #11 topics are covered               | [ ] Pass [ ] Fail [ ] Needs review |                     |

## 4. Gherkin Acceptance-Criteria Validation

| Check                                                              | Status                             | Evidence / Findings |
| ------------------------------------------------------------------ | ---------------------------------- | ------------------- |
| Every scenario uses Given, When, and Then                          | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Preconditions are clearly defined                                  | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Triggering actions are clear                                       | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Expected outcomes are observable                                   | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Negative scenarios are included where relevant                     | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Acceptance criteria can be automated or manually tested            | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Terminology is consistent with the requirements                    | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Status values and permissions are not assumed without confirmation | [ ] Pass [ ] Fail [ ] Needs review |                     |

## 5. Non-Functional Requirements Validation

| Check                                                    | Status                             | Evidence / Findings |
| -------------------------------------------------------- | ---------------------------------- | ------------------- |
| At least six NFRs are documented                         | [ ] Pass [ ] Fail [ ] Needs review |                     |
| NFR quality characteristics are identified               | [ ] Pass [ ] Fail [ ] Needs review |                     |
| NFRs are aligned with relevant ISO 25010 characteristics | [ ] Pass [ ] Fail [ ] Needs review |                     |
| NFRs have measurable acceptance values                   | [ ] Pass [ ] Fail [ ] Needs review |                     |
| NFRs identify the relevant user or system context        | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Measurement methods or test approaches are documented    | [ ] Pass [ ] Fail [ ] Needs review |                     |
| NFRs avoid vague terms such as fast, secure, or reliable | [ ] Pass [ ] Fail [ ] Needs review |                     |
| NFR assumptions are recorded                             | [ ] Pass [ ] Fail [ ] Needs review |                     |

### ISO 25010 Quality Characteristics

Document the applicable characteristic for each NFR:

- [ ] Functional suitability
- [ ] Performance efficiency
- [ ] Compatibility
- [ ] Usability
- [ ] Reliability
- [ ] Security
- [ ] Maintainability
- [ ] Portability
- [ ] Privacy-related requirements, where applicable to security or confidentiality

## 6. NFR Review Table

| NFR ID | Requirement        | ISO 25010 Characteristic | Metric / Threshold | Test or Validation Method | Status                             |
| ------ | ------------------ | ------------------------ | ------------------ | ------------------------- | ---------------------------------- |
| NFR-01 | [Requirement text] | [Characteristic]         | [Metric]           | [Method]                  | [ ] Pass [ ] Fail [ ] Needs review |
| NFR-02 | [Requirement text] | [Characteristic]         | [Metric]           | [Method]                  | [ ] Pass [ ] Fail [ ] Needs review |
| NFR-03 | [Requirement text] | [Characteristic]         | [Metric]           | [Method]                  | [ ] Pass [ ] Fail [ ] Needs review |
| NFR-04 | [Requirement text] | [Characteristic]         | [Metric]           | [Method]                  | [ ] Pass [ ] Fail [ ] Needs review |
| NFR-05 | [Requirement text] | [Characteristic]         | [Metric]           | [Method]                  | [ ] Pass [ ] Fail [ ] Needs review |
| NFR-06 | [Requirement text] | [Characteristic]         | [Metric]           | [Method]                  | [ ] Pass [ ] Fail [ ] Needs review |

If more than six NFRs are documented, add one table row for each additional requirement.

## 7. Consistency and Traceability Review

| Check                                               | Status                             | Evidence / Findings |
| --------------------------------------------------- | ---------------------------------- | ------------------- |
| User stories match the stakeholder analysis         | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Functional requirements match stakeholder needs     | [ ] Pass [ ] Fail [ ] Needs review |                     |
| NFRs support the stakeholder and platform goals     | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Backlog stories match the approved story catalogue  | [ ] Pass [ ] Fail [ ] Needs review |                     |
| WSJF estimates and rankings use approved stories    | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Story IDs are consistent across all documents       | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Stakeholder names and roles are consistent          | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Status and workflow terminology is consistent       | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Assumptions do not contradict approved requirements | [ ] Pass [ ] Fail [ ] Needs review |                     |
| Constraints are consistent with the backlog         | [ ] Pass [ ] Fail [ ] Needs review |                     |

## 8. Ambiguity, Duplication, and Contradiction Review

| Item ID | Location           | Issue Type                                             | Description | Required Action | Owner   | Resolution Status          |
| ------- | ------------------ | ------------------------------------------------------ | ----------- | --------------- | ------- | -------------------------- |
| RV-01   | [File and section] | Ambiguity / Duplication / Contradiction / Traceability | [Finding]   | [Action]        | [Owner] | Open / Resolved / Accepted |
| RV-02   | [File and section] | Ambiguity / Duplication / Contradiction / Traceability | [Finding]   | [Action]        | [Owner] | Open / Resolved / Accepted |

Add a row for every issue found.

## 9. Review Comments and Resolution

| Comment ID | Source                    | Comment   | Decision / Resolution | Reviewer | Status                      |
| ---------- | ------------------------- | --------- | --------------------- | -------- | --------------------------- |
| RC-01      | [Reviewer or stakeholder] | [Comment] | [Resolution]          | [Name]   | Open / Addressed / Accepted |
| RC-02      | [Reviewer or stakeholder] | [Comment] | [Resolution]          | [Name]   | Open / Addressed / Accepted |

No unresolved review comment should be silently ignored. Any accepted deviation must include an owner and rationale.

## 10. Testability Review

| Requirement / Story | Validation Method                                              | Test or Review Data Needed | Responsible Role | Status                    |
| ------------------- | -------------------------------------------------------------- | -------------------------- | ---------------- | ------------------------- |
| [ID and summary]    | Manual test / Automated test / Stakeholder review / Inspection | [Data or evidence]         | [Role]           | [ ] Pass [ ] Needs review |
| [ID and summary]    | Manual test / Automated test / Stakeholder review / Inspection | [Data or evidence]         | [Role]           | [ ] Pass [ ] Needs review |

## 11. Final Validation Decision

- [ ] Complete — all required checks pass.
- [ ] Conditional — findings are recorded and assigned owners.
- [ ] Rejected — unresolved ambiguities or contradictions require revision.

**Review date:** __________________
**Reviewer(s):** __________________
**Approved by:** __________________
**Final decision:** __________________
