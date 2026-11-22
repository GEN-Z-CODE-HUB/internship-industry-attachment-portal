# 2. Stakeholder Analysis and Requirements Elicitation

**Issue:** #5
**Milestone:** M1 — Requirements Engineering

## 2.1 Purpose

This document identifies stakeholders for the Internship and Industrial Attachment Portal, their objectives and responsibilities, the problems they experience, their expected platform interactions, and the requirements arising from those needs.

## 2.2 Main Problem

Internship and industrial attachment coordination involves students, companies, academic supervisors, and department administrators using disconnected processes.

Existing coordination can involve fragmented communication, manual document handling, inconsistent application tracking, limited placement visibility, and difficulty maintaining and reporting logbook, supervision, and evaluation records.

The platform should centralise the attachment lifecycle while providing role-specific access and traceable records.

## 2.3 Primary Stakeholders

### 2.3.1 Students


**Objectives**

- Discover suitable internship opportunities.
- Submit applications and supporting documents.
- Track application and placement status.
- Maintain a digital attachment logbook.
- Receive feedback and complete required evaluations.

**Responsibilities**

- Maintain accurate profile and academic information.
- Search for and apply to suitable opportunities.
- Submit required documents.
- Maintain timely and accurate logbook entries.
- Respond to placement and supervisor communications.

**Current Problems**

- Opportunities may be communicated through disconnected channels.
- Eligibility and application requirements may be unclear.
- It can be difficult to track application or placement status.
- Logbooks and supporting evidence may be maintained manually or through separate tools.
- Feedback may be delayed or difficult to retain.
- Students may receive inconsistent placement updates.

**Expected Interactions**

- Register and authenticate.
- View and search internship opportunities.
- Submit, update, or withdraw applications.
- Upload supporting documents.
- Track application status.
- Create and submit logbook entries.
- View supervisor feedback and evaluation records.
- Receive relevant notifications.

**Needs and Expectations**

- A central, searchable catalogue of opportunities.
- Clear eligibility, requirements, and deadlines.
- Secure document submission.
- Visible application and placement history.
- A simple logbook workflow.
- Timely status updates and feedback.
- Appropriate protection of personal information.

**Key Requirements**

- Students shall be able to search and view eligible internship opportunities.
- Students shall be able to submit and track applications.
- Students shall be able to maintain, submit, and review their logbooks.
- Students shall receive updates for application, placement, and logbook events.

### 2.3.2 Companies

**Objectives**

- Publish internship opportunities.
- Review student applications.
- Select suitable applicants.
- Record placement outcomes.
- Communicate with students and the university.

**Responsibilities**

- Maintain accurate organisational profiles.
- Publish complete and current vacancy information.
- Review applications within agreed timelines.
- Record applicant decisions and confirmed placements.
- Protect applicant information and follow departmental requirements.

**Current Problems**

- Opportunity publication may be manual or inconsistent.
- Applications may arrive through separate communication channels.
- Applicant information may be incomplete or difficult to organise.
- Placement status may not be centrally visible.
- It can be difficult to maintain an audit trail of decisions.

**Expected Interactions**

- Register and authenticate as an authorised organisation.
- Maintain company profile information.
- Create, edit, publish, and close opportunities.
- View applications associated with those opportunities.
- Update applicant or placement outcomes.
- Communicate approved placement information.
- View only authorised student records.

**Needs and Expectations**

- A clear opportunity-management workflow.
- Structured applicant information.
- Secure access to relevant documents.
- Visible application and placement statuses.
- Notifications for new applications or required actions.
- A traceable history of published opportunities and decisions.

**Key Requirements**

- Companies shall be able to publish and manage internship opportunities.
- Companies shall be able to view and review authorised applications.
- Companies shall be able to record or update application outcomes.
- Companies shall be able to confirm placements.
- Companies shall only access information associated with their authorised opportunities.

### 2.3.3 Academic Supervisors

**Objectives**

- Monitor assigned students during attachment periods.
- Review logbook submissions.
- Provide feedback.
- Record supervision activities.
- Complete student evaluations.

**Responsibilities**

- Review assigned student records.
- Provide timely, constructive feedback.
- Record supervision interactions and interventions.
- Complete evaluations according to departmental requirements.
- Escalate concerns through approved departmental processes.

**Current Problems**

- Student records may be fragmented or inaccessible.
- Logbooks may be difficult to locate or verify.
- Feedback and supervision activity may not be recorded consistently.
- It may be difficult to identify overdue or incomplete submissions.
- Evaluation evidence may be inconsistent or unavailable.

**Expected Interactions**

- Authenticate and view assigned students.
- Review placement and logbook information.
- Provide feedback or request revisions.
- Record supervision activity.
- Complete required evaluations.
- View deadlines and outstanding tasks.

**Needs and Expectations**

- A clear list of assigned students.
- Complete and chronological placement records.
- Efficient logbook-review workflows.
- Visible submission deadlines and status.
- Traceable feedback and evaluation records.
- Alerts for overdue or incomplete work.

**Key Requirements**

- Supervisors shall be able to view their assigned students.
- Supervisors shall be able to review submitted logbook entries.
- Supervisors shall be able to provide feedback and request revisions.
- Supervisors shall be able to record supervision activity.
- Supervisors shall be able to complete and submit evaluations.

### 2.3.4 Department Administrators

**Objectives**

- Coordinate departmental attachment programmes.
- Monitor applications and placements.
- Assign academic supervisors.
- Maintain accurate programme information.
- Produce departmental reports.

**Responsibilities**

- Configure approved academic periods and programme rules.
- Manage authorised users and role assignments.
- Monitor applications and placement status.
- Assign supervisors to students.
- Investigate exceptions and incomplete records.
- Produce reports for academic and operational use.

**Current Problems**

- Placement records may be incomplete or inconsistent.
- Programme status may require manual aggregation.
- Supervisor assignments may be difficult to track.
- Supervisors or students may miss deadlines.
- Reports may require repeated manual reconciliation.
- Multiple disconnected records may refer to the same student or placement.

**Expected Interactions**

- Manage approved users and role assignments.
- Configure department programmes and deadlines.
- Monitor application, placement, logbook, and evaluation status.
- Assign supervisors.
- View dashboards and summaries.
- Export or generate authorised reports.
- Review exceptions and incomplete records.

**Needs and Expectations**

- Centralised and accurate programme data.
- Role-based access control.
- Configurable academic periods and deadlines.
- Current programme dashboards.
- Filterable and exportable reports.
- An auditable history of important changes.
- Clear processes for duplicate or incomplete records.

**Key Requirements**

- Administrators shall be able to manage authorised users and roles.
- Administrators shall be able to configure programme periods and deadlines.
- Administrators shall be able to monitor placement, supervision, and evaluation status.
- Administrators shall be able to assign supervisors.
- Administrators shall be able to generate departmental reports.

## 2.4. Stakeholder Interaction Summary


| Stakeholder              | Primary Entry Point  | Key Activities                                               | Main Outputs                                  |
| ------------------------ | -------------------- | ------------------------------------------------------------ | --------------------------------------------- |
| Student                  | Student dashboard    | Search, apply, submit logbooks, receive feedback             | Applications, placement records, logbooks     |
| Company                  | Company dashboard    | Publish opportunities, review applicants, confirm placements | Vacancy records and placement decisions       |
| Academic Supervisor      | Supervisor dashboard | Monitor students, review logbooks, evaluate performance      | Feedback, supervision records and evaluations |
| Department Administrator | Department dashboard | Configure programmes, assign supervisors, monitor activity   | Reports, assignments and programme summaries  |

## 2.5. Shared Requirements

### 2.5.1 Functional Requirements


- The system shall support secure authentication and role-based access.
- Students shall be able to search and apply for published opportunities.
- Companies shall be able to publish and manage opportunities.
- Companies shall be able to review authorised applications.
- Administrators shall be able to confirm placements and assign supervisors.
- Students shall be able to create and submit digital logbook entries.
- Supervisors shall be able to review logbooks and provide feedback.
- Supervisors shall be able to submit student evaluations.
- Administrators shall be able to monitor and report programme activity.
- The system shall record important status changes.
- The system shall notify stakeholders of relevant workflow events.

### 2.5.2 Non-Functional Requirements


- Role-based access shall prevent unauthorised access to records.
- Personal, academic, application, and evaluation data shall be handled securely.
- Uploaded documents shall be validated and protected.
- Supported interfaces shall be responsive and accessible.
- Validation and error messages shall be clear.
- Important operations shall be protected by appropriate authentication and session controls.
- The system shall be maintainable and supportable through modular components.
- Activity logs shall support audit and troubleshooting.

## 2.6. Assumptions


- Each user belongs to one of the primary stakeholder groups or is assigned another authorised role.
- Each placement belongs to an academic department.
- A student may require one assigned academic supervisor, subject to departmental policy.
- Student and company access will be restricted to records relevant to that stakeholder.
- Academic supervisors will access only records for assigned students.
- Department administrators will be limited to authorised departmental information.
- Department-specific eligibility, deadlines, document requirements, and evaluation forms may vary and should be configurable.
- Ghana’s Data Protection Act, 2012 (Act 843) should be considered when handling personal information.
- Synthetic data shall be used in development and demonstration environments.
- Requirements not confirmed by stakeholders are proposals rather than approved decisions.

## 2.7. Constraints


- The initial release shall remain within the confirmed project scope.
- Real student records, CVs, credentials, and evaluation data shall not be committed to the repository.
- External system integration is not confirmed for the initial release.
- Automated placement decisions are out of scope.
- The implementation shall follow repository architecture and contribution policies.
- Departmental policies may require configuration rather than hard-coded implementation.
- The final technology and deployment stack shall follow approved project decisions.

## 2.8. Out of Scope for the Initial Release


The following items are not confirmed requirements:

- Automated student recruitment or rejection.
- Payroll and salary management.
- Automated employment contract generation.
- Electronic signatures.
- External student-information-system integration.
- AI-assisted CV matching.
- Placement decisions without human approval.
- Organisation-wide reporting outside authorised departmental scope.

## 2.9. Unresolved Questions


1. What exact eligibility rules apply to each programme or department?
2. How are company accounts verified before opportunities can be published?
3. Can companies access applicant documents before a formal application is reviewed?
4. Is every student assigned one supervisor, or can supervision be shared?
5. Must logbook entries be approved by a supervisor, company representative, or both?
6. What logbook fields and supporting evidence are mandatory?
7. What evaluation form, rating scale, and approval process are required?
8. Which application statuses must be represented by the system?
9. May students withdraw applications after placement confirmation?
10. What deadlines and reminder schedules apply?
11. Who may correct submitted records, and under what conditions?
12. What report formats and data exports are required?
13. How long must application, placement, logbook, and evaluation records be retained?
14. Which notification channels are required?
15. Must the platform integrate with existing university systems?
16. How will the system handle students with multiple placements or attachment periods?
17. What offline or low-connectivity behaviour is required?
18. How will access be revoked for suspended or graduated users?

## 2.10. Stakeholder Validation Plan
## 10. Stakeholder Validation Plan

Stakeholders should validate requirements through these steps:

1. Hold discovery sessions with representatives of all four primary stakeholder groups.
2. Present each stakeholder’s proposed workflow using realistic scenarios.
3. Ask stakeholders to confirm objectives, responsibilities, problems, and required outputs.
4. Document agreed requirements and reject or revise unsupported proposals.
5. Validate role-based access and information boundaries.
6. Obtain approval for assumptions, priorities, and out-of-scope items.
7. Prototype or diagram key workflows where practical.
8. Ask each stakeholder to confirm that acceptance scenarios reflect their needs.
9. Record decisions and unresolved questions with an owner and target resolution date.
10. Obtain final stakeholder and project-team approval before implementation decisions proceed.

### Suggested Stakeholder Session Outputs

- Approved stakeholder list.
- Confirmed role responsibilities.
- Approved needs and expectations.
- Confirmed priority and mandatory requirements.
- Approved workflow examples.
- Resolved or owned unanswered questions.
- Confirmation of scope boundaries.

## 2.11. Requirement Priorities

| Requirement                                 | Priority | Primary Stakeholders                |
| ------------------------------------------- | -------- | ----------------------------------- |
| Secure authentication and role-based access | Must     | All                                 |
| Opportunity publishing                      | Must     | Companies, students                 |
| Application submission and tracking         | Must     | Students, companies                 |
| Placement confirmation                      | Must     | Administrators, companies, students |
| Digital logbooks                            | Must     | Students, supervisors               |
| Supervisor feedback                         | Must     | Supervisors, students               |
| Student evaluations                         | Must     | Supervisors, administrators         |
| Department dashboards and reports           | Must     | Administrators                      |
| Status notifications                        | Should   | All                                 |
| CV-to-internship matching                   | Could    | Students, companies                 |
| External system integration                 | Could    | Administrators                      |

## 12. Acceptance Criteria Validation

| Acceptance Criterion                                         | Evidence                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------- |
| All four stakeholder groups are documented                   | Section 3                                                     |
| Each stakeholder has clearly defined needs and expectations  | Sections 3.1–3.4                                             |
| The main problem is documented                               | Section 2                                                     |
| Assumptions and unresolved questions are recorded            | Sections 6 and 9                                              |
| Findings are ready for inclusion in `docs/requirements.md` | This document is structured for direct review and integration |

## 13. Traceability

| Issue | Documented Deliverable                                                                                                                              |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| #5    | Stakeholder objectives, responsibilities, problems, interactions, requirements, assumptions, constraints, unresolved questions, and validation plan |


## 4. Operational and Technical Non-Functional Requirements (NFRs)

The following requirements define the operational and technical quality targets for the platform. They are aligned with ISO/IEC 25010:2023 quality characteristics and are tailored to the proposed React/Node.js/Express/PostgreSQL technology stack.

### NFR-01: Performance Efficiency (Response Time)

## 4. Operational and Technical Non-Functional Requirements (NFRs)

The following requirements define the operational and technical quality targets for the platform. They are aligned with ISO/IEC 25010:2023 quality characteristics and are tailored to the proposed React/Node.js/Express/PostgreSQL technology stack.

### NFR-01: Performance Efficiency (Response Time)
- **ISO 25010 Characteristic:** Performance Efficiency (Time Behaviour)
- **Requirement:** The system must process and respond to standard API requests within an acceptable timeframe under normal load.
- **Measurable Target:** 95th percentile (p95) response time must be **≤ 500ms** for standard GET endpoints (e.g., viewing postings), and **≤ 1000ms** for complex aggregated dashboard queries.
- **Assumptions:** Normal load is defined as 100 concurrent users. Database indexes are optimized for read operations.
- **Verification Method:** Automated load testing using k6 in the CI/CD pipeline; API response time logging in the staging environment.

### NFR-02: Reliability (Availability)

- **ISO 25010 Characteristic:** Reliability (Availability)
- **Requirement:** The system must remain operational and accessible during core university working hours.
- **Measurable Target:** **99.5% uptime** during core hours (08:00 – 18:00 GMT, Monday–Friday).
- **Assumptions:** The staging/production environment uses a standard cloud host with built-in redundancy.
- **Verification Method:** Uptime monitoring service (e.g., UptimeRobot) pinging the `/health` endpoint every 5 minutes.

### NFR-03: Scalability & Capacity

- **ISO 25010 Characteristic:** Performance Efficiency (Capacity)
- **Requirement:** The system shall handle peak application periods (e.g., when major internship postings go live) without crashing.
- **Measurable Target:** The system must support **at least 500 concurrent users** while maintaining CPU utilization below 70% on the application server. File uploads (CVs) must support up to **5MB per file**.
- **Assumptions:** The Node.js API is stateless, allowing horizontal scaling. Document storage is handled via cloud storage.
- **Verification Method:** Stress testing (ramping up to 500 virtual users) using k6; architectural review to confirm statelessness.

### NFR-04: Reliability (Backup & Recovery)

- **ISO 25010 Characteristic:** Reliability (Recoverability)
- **Requirement:** The system must protect against data loss and recover quickly from failures.
- **Measurable Target:** Automated database backups daily. Recovery Point Objective (RPO) **≤ 24 hours**; Recovery Time Objective (RTO) **≤ 2 hours**.
- **Assumptions:** The PostgreSQL database uses automated daily snapshots.
- **Verification Method:** Documented runbook; executing a quarterly restore drill in the staging environment.

### NFR-05: Maintainability & Operational Monitoring

- **ISO 25010 Characteristic:** Maintainability (Modularity, Testability) & Operability
- **Requirement:** The system must provide structured logs and health checks for rapid diagnosis.
- **Measurable Target:** API exposes a `/health` endpoint returning HTTP 200. All API errors logged in structured JSON format within **100ms**. Codebase maintains **≥ 70% branch coverage**.
- **Assumptions:** Winston or Morgan logging libraries are used in Node.js.
- **Verification Method:** CI pipeline enforces coverage gate; test `/health` endpoint manually and via uptime monitors.

### NFR-06: Security (Access Control)

- **ISO 25010 Characteristic:** Security (Confidentiality, Integrity)
- **Requirement:** The system must strictly enforce role-based access to protect sensitive data (CVs, evaluations) in compliance with Act 843.
- **Measurable Target:** **100%** of protected endpoints must reject unauthorized access (HTTP 403). Passwords hashed using bcrypt (cost factor ≥ 10).
- **Assumptions:** JWT or session cookies handle authentication; middleware enforces role checks.
- **Verification Method:** Automated integration tests attempting unauthorized access; SAST via GitHub Actions.
- **Verification Method:** Automated integration tests attempting unauthorized access; SAST via GitHub Actions.
