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

## 2.12. Acceptance Criteria Validation

| Acceptance Criterion                                         | Evidence                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------- |
| All four stakeholder groups are documented                   | Section 3                                                     |
| Each stakeholder has clearly defined needs and expectations  | Sections 3.1–3.4                                             |
| The main problem is documented                               | Section 2                                                     |
| Assumptions and unresolved questions are recorded            | Sections 6 and 9                                              |
| Findings are ready for inclusion in `docs/requirements.md` | This document is structured for direct review and integration |

## 2.13. Traceability

| Issue | Documented Deliverable                                                                                                                              |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| #5    | Stakeholder objectives, responsibilities, problems, interactions, requirements, assumptions, constraints, unresolved questions, and validation plan |

# 3. User-Story Catalogue

**Issue:** #6 — Develop User Stories and Gherkin Acceptance Criteria
**Milestone:** M1 — Requirements Engineering

## 3.1. Purpose

This catalogue defines at least 12 clear, atomic, and testable user stories for the Internship and Industrial Attachment Portal.

Each story includes:

- A user role.
- A desired action.
- A user benefit.
- A unique identifier.
- Gherkin acceptance criteria.

## 3.2. Stakeholder Coverage

| Stakeholder              | Covered Areas                                                                            |
| ------------------------ | ---------------------------------------------------------------------------------------- |
| Student                  | Registration, profile management, opportunity discovery, applications, logbooks, reports |
| Company                  | Profile management, opportunity management, application review                           |
| Academic Supervisor      | Supervisor assignments, logbooks, evaluations, progress tracking                         |
| Department Administrator | Supervisor assignment, document oversight, dashboards, reports                           |

## 3.3. User Stories

### US-01 — Student registration

**As a** student,
**I want** to register for an account,
**so that** I can access student services in the portal.

**Acceptance criteria**

```gherkin
Scenario: Student registers with valid details
  Given I am not signed in
  And I do not already have an account using my details
  When I submit valid registration information
  Then my student account is created
  And I receive confirmation of successful registration
```

### US-02 — Student profile management

**As a** student,
**I want** to view and update my profile,
**so that** my personal and academic information remains accurate.

**Acceptance criteria**

```gherkin
Scenario: Student updates profile information
  Given I am signed in as a student
  When I save valid changes to my profile
  Then the updated information is displayed
  And the updated information is available to authorised portal activities

Scenario: Student submits invalid profile information
  Given I am signed in as a student
  When I save profile changes that are incomplete or invalid
  Then the portal identifies the fields that need correction
  And my valid existing profile information remains unchanged
```

### US-03 — Internship opportunity discovery

**As a** student,
**I want** to search and browse published internship opportunities,
**so that** I can find placements that match my interests and eligibility.

**Acceptance criteria**

```gherkin
Scenario: Student discovers an opportunity
  Given internship opportunities are published
  And I am viewing the opportunity catalogue
  When I search or filter using available criteria
  Then opportunities matching my criteria are displayed
  And I can open an opportunity to view its details
```

### US-04 — Internship application submission

**As a** student,
**I want** to submit an application for an available opportunity,
**so that** the company can consider me for placement.

**Acceptance criteria**

```gherkin
Scenario: Student submits a complete application
  Given I am signed in as a student
  And the opportunity is accepting applications
  And I have provided the required application information
  When I submit the application
  Then the application is recorded
  And I can view the submitted application
  And I receive confirmation of submission
```

### US-05 — Application status tracking

**As a** student,
**I want** to view the status of my applications,
**so that** I know the progress of each opportunity.

**Acceptance criteria**

```gherkin
Scenario: Student views application progress
  Given I am signed in as a student
  And I have submitted at least one application
  When I open my application list
  Then I can see the current status of each application
  And I can open an application to view its available details

Scenario: Student has no applications
  Given I am signed in as a student
  And I have not submitted an application
  When I open my application list
  Then the portal indicates that no applications are available
```

### US-06 — Company profile management

**As a** company representative,
**I want** to create and maintain my company profile,
**so that** students and authorised university users can access accurate company information.

**Acceptance criteria**

```gherkin
Scenario: Company updates its profile
  Given I am signed in with permission to manage the company profile
  When I save valid company profile changes
  Then the updated profile is displayed
  And the changes are associated with my company

Scenario: Company submits incomplete profile information
  Given I am signed in with permission to manage the company profile
  When I save incomplete or invalid information
  Then the portal identifies the fields requiring correction
  And incomplete changes are not published
```

### US-07 — Internship opportunity management

**As a** company representative,
**I want** to create and manage internship opportunities,
**so that** eligible students can discover suitable placements.

**Acceptance criteria**

```gherkin
Scenario: Company publishes an opportunity
  Given I am signed in with permission to manage opportunities
  And I have entered valid opportunity details
  When I publish the opportunity
  Then the opportunity becomes visible in the published catalogue
  And it is associated with my company

Scenario: Company closes an opportunity
  Given I am signed in with permission to manage opportunities
  And I have a published opportunity
  When I close the opportunity
  Then it is no longer available for new applications
  And existing application records remain accessible to authorised users
```

### US-08 — Application review

**As a** company representative,
**I want** to review applications submitted to my opportunities,
**so that** I can make informed applicant decisions.

**Acceptance criteria**

```gherkin
Scenario: Company reviews an application
  Given I am signed in with permission to manage the relevant opportunity
  And an application has been submitted
  When I open the application
  Then I can view the application information I am authorised to access
  And I can record the decision supported by the approved workflow
```

### US-09 — Supervisor assignment

**As a** department administrator,
**I want** to assign an academic supervisor to a student placement,
**so that** responsibility for monitoring the student is clearly recorded.

**Acceptance criteria**

```gherkin
Scenario: Administrator assigns an academic supervisor
  Given I am signed in with permission to manage placements
  And the student has an active or confirmed placement
  And the selected academic supervisor is eligible for assignment
  When I assign the supervisor
  Then the assignment is recorded
  And the student appears in the supervisor’s assigned-student list
```

### US-10 — Digital logbook management

**As a** student,
**I want** to create, update, and submit digital logbook entries,
**so that** I can document my attachment activities and learning.

**Acceptance criteria**

```gherkin
Scenario: Student submits a logbook entry
  Given I am signed in as a student
  And I have an active placement
  When I submit an entry containing the required information
  Then the entry is saved against my placement
  And I can view its submission status

Scenario: Student updates an unpublished logbook entry
  Given I am signed in as a student
  And I have an entry that is permitted to be edited
  When I save valid changes
  Then the updated entry is displayed
  And the changes are retained for the placement
```

### US-11 — Logbook review

**As an** academic supervisor,
**I want** to review submitted logbook entries,
**so that** I can assess progress and provide feedback.

**Acceptance criteria**

```gherkin
Scenario: Supervisor reviews a submitted logbook entry
  Given I am signed in as an academic supervisor
  And a logbook entry has been submitted by an assigned student
  When I open the entry
  Then I can view the entry and supporting information
  And I can submit feedback or request a revision using the approved workflow
```

### US-12 — Supervisor evaluation

**As an** academic supervisor,
**I want** to complete and submit an evaluation for an assigned student,
**so that** the student’s attachment performance is formally recorded.

**Acceptance criteria**

```gherkin
Scenario: Supervisor submits an evaluation
  Given I am signed in as the assigned supervisor
  And an evaluation is available for the student
  When I complete and submit the required evaluation fields
  Then the evaluation is recorded against the student placement
  And authorised users can view its submitted status
```

### US-13 — Student progress tracking

**As an** academic supervisor,
**I want** to view progress for my assigned students,
**so that** I can identify activity, submissions, and issues requiring attention.

**Acceptance criteria**

```gherkin
Scenario: Supervisor views assigned-student progress
  Given I am signed in as an academic supervisor
  And I have students assigned to me
  When I open the progress view
  Then I see progress information for my assigned students
  And I cannot access records outside my assignments

Scenario: Supervisor has no assigned students
  Given I am signed in as an academic supervisor
  And no students are assigned to me
  When I open the progress view
  Then the portal indicates that no assigned students are available
```

### US-14 — Department placement progress tracking

**As a** department administrator,
**I want** to monitor placement and supervision progress,
**so that** I can coordinate programme activities and address exceptions.

**Acceptance criteria**

```gherkin
Scenario: Administrator monitors placement progress
  Given I am signed in with departmental monitoring permission
  When I open the placement progress view
  Then I see placement status information for my authorised department
  And I can identify records that require action

Scenario: Administrator filters placement progress
  Given I am signed in with departmental monitoring permission
  When I apply an available department, programme, or placement filter
  Then the view displays only matching records within my authorised scope
```

### US-15 — Attachment report submission

**As a** student,
**I want** to submit my required attachment report,
**so that** the department can review my completed attachment activities.

**Acceptance criteria**

```gherkin
Scenario: Student submits an attachment report
  Given I am signed in as a student
  And I have an active or completed placement
  And report submission is available
  When I submit a report that meets the displayed requirements
  Then the report is recorded against my placement
  And I can view its submission status
```

### US-16 — Report review

**As a** department administrator,
**I want** to review submitted attachment reports,
**so that** I can coordinate final departmental review and records.

**Acceptance criteria**

```gherkin
Scenario: Administrator opens a submitted report
  Given I am signed in with permission to review reports
  And a report has been submitted
  When I open the report
  Then I can view the report and its available details
  And I can use the approved departmental review workflow
```

### US-17 — Document upload

**As a** student,
**I want** to upload supporting documents to my application or placement record,
**so that** authorised users can review the required evidence.

**Acceptance criteria**

```gherkin
Scenario: Student uploads a valid document
  Given I am signed in as a student
  And I am authorised to update the relevant record
  And the document meets the displayed requirements
  When I upload the document
  Then the document is attached to the correct record
  And I receive confirmation of successful upload
```

### US-18 — Document access

**As an** authorised user,
**I want** to view or download documents permitted for my role,
**so that** I can complete my assigned task.

**Acceptance criteria**

```gherkin
Scenario: Authorised user opens a permitted document
  Given I am signed in
  And I have permission to access the related record
  When I open the document
  Then I can view or download the document
  And the document remains associated with the correct record
```

### US-19 — Workflow notifications

**As a** portal user,
**I want** to receive notifications for relevant workflow events,
**so that** I can take required actions or review important updates.

**Acceptance criteria**

```gherkin
Scenario: User receives a relevant notification
  Given I am signed in or have a configured notification destination
  And a workflow event is relevant to my account
  When the portal processes the event
  Then I receive a notification through a supported channel
  And the notification clearly identifies the event or required action
```

### US-20 — Department dashboard

**As a** department administrator,
**I want** to view a department dashboard,
**so that** I can monitor applications, placements, supervision, and evaluation activity.

**Acceptance criteria**

```gherkin
Scenario: Administrator views the dashboard
  Given I am signed in with departmental dashboard permission
  When I open the department dashboard
  Then I see an overview for my authorised department
  And the summary reflects the current available records

Scenario: Administrator applies dashboard filters
  Given I am viewing the department dashboard
  When I apply an available programme or reporting-period filter
  Then the dashboard displays only matching records within my authorised scope
```

### US-21 — Department report generation

**As a** department administrator,
**I want** to generate department reports,
**so that** I can review and communicate programme outcomes.

**Acceptance criteria**

```gherkin
Scenario: Administrator generates a report
  Given I am signed in with reporting permission
  And reporting data is available for the selected period
  When I select the required report options
  Then the report displays authorised departmental data
  And I can use the available export or submission function
```

## 3.4. Requirements Coverage

| Required Topic                              | User Stories        |
| ------------------------------------------- | ------------------- |
| Student registration and profile management | US-01, US-02        |
| Internship opportunity discovery            | US-03               |
| Internship applications                     | US-04, US-05        |
| Company profile and opportunity management  | US-06, US-07, US-08 |
| Supervisor assignment                       | US-09               |
| Logbook management                          | US-10, US-11        |
| Supervisor evaluations                      | US-12               |
| Progress tracking                           | US-13, US-14        |
| Report submission                           | US-15, US-16        |
| Document handling                           | US-17, US-18        |
| Notifications                               | US-19               |
| Department dashboards and reports           | US-20, US-21        |

## 3.5. Stakeholder Representation

| Stakeholder              | User Stories                                           |
| ------------------------ | ------------------------------------------------------ |
| Student                  | US-01, US-02, US-03, US-04, US-05, US-10, US-15, US-17 |
| Company                  | US-06, US-07, US-08                                    |
| Academic Supervisor      | US-09, US-11, US-12, US-13                             |
| Department Administrator | US-09, US-14, US-16, US-20, US-21                      |

## 3.6. Story Quality Review

All user stories:

- Use a unique identifier.
- Describe value from a stakeholder perspective.
- Avoid prescribing implementation details.
- Have Gherkin acceptance criteria.
- Separate distinct actions into individual stories.
- Use role-based language and testable outcomes.

Before implementation, stakeholders should confirm:

- Registration and profile fields.
- Opportunity eligibility and application rules.
- Company verification and document access.
- Placement and application statuses.
- Supervisor assignment rules.
- Logbook and evaluation requirements.
- Report formats and submission rules.
- Notification events and channels.
- Dashboard filters and report permissions.

## 3.7. Acceptance-Criteria Validation

| Acceptance Criterion                        | Evidence                              |
| ------------------------------------------- | ------------------------------------- |
| At least 12 user stories are documented     | 21 user stories are documented        |
| All four stakeholder groups are represented | Section 5                             |
| Every story has Gherkin acceptance criteria | Section 3                             |
| Stories are clear, atomic, and testable     | One primary user goal per story       |
| Stories have unique identifiers             | US-01 through US-21                   |
| No duplicate or contradictory stories exist | Coverage reviewed in Sections 4 and 5 |

```
```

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

# 5.Prioritised Product Backlog — WSJF

**Related issue:** #10 — Prioritised Product Backlog with WSJF
**Status:** Draft for stakeholder validation
**Source:** User-story catalogue US-01–US-21

## 5.1. Purpose

This backlog ranks the documented user stories using Weighted Shortest Job First (WSJF). Scores are relative estimates for planning, not commitments or precise measures of value.

The estimates below are provisional because stakeholder approval, departmental policies, and implementation details have not yet been confirmed.

## 5.2. WSJF Scoring Criteria

**WSJF = Cost of Delay ÷ Job Size**

For this backlog:

**Cost of Delay = Business Value + Time Criticality + Risk Reduction / Opportunity Enablement**

Each factor uses a relative modified Fibonacci scale:

| Score | Relative meaning |
| ----: | ---------------- |
|     1 | Very low         |
|     2 | Low              |
|     3 | Moderate-low     |
|     5 | Moderate         |
|     8 | High             |
|    13 | Very high        |

### Scoring dimensions

- **Business Value (BV):** Contribution to stakeholder needs and the portal’s primary outcomes.
- **Time Criticality (TC):** How much value is lost or delayed if the story is not delivered soon, for example because it blocks an academic attachment period or time-sensitive workflow.
- **Risk Reduction / Opportunity Enablement (RR/OE):** Reduction of operational, privacy, or coordination risks, or enablement of other valuable work.
- **Job Size (JS):** Relative effort, complexity, and uncertainty. A higher number means a larger job.

Scores use the same scale for Cost of Delay components and Job Size. A higher WSJF score indicates higher relative priority.

## 5.3. Prioritised Backlog

Items with equal WSJF scores share the same priority rank. Ties should be resolved through stakeholder discussion, dependencies, and delivery sequencing.

| Rank | Story ID | Backlog item                          | BV | TC | RR/OE | Cost of Delay | JS |           WSJF |
| ---: | -------- | ------------------------------------- | -: | -: | ----: | ------------: | -: | -------------: |
|    1 | US-09    | Assign an academic supervisor         |  8 |  8 |     8 |            24 |  3 | **8.00** |
|    2 | US-01    | Register a student account            |  8 |  5 |     8 |            21 |  3 | **7.00** |
|    2 | US-05    | Track application status              |  8 |  8 |     5 |            21 |  3 | **7.00** |
|    2 | US-18    | Access an authorised document         |  8 |  5 |     8 |            21 |  3 | **7.00** |
|    3 | US-02    | Manage a student profile              |  8 |  5 |     5 |            18 |  3 | **6.00** |
|    3 | US-06    | Manage a company profile              |  8 |  5 |     5 |            18 |  3 | **6.00** |
|    3 | US-13    | Track assigned-student progress       |  8 |  5 |     5 |            18 |  3 | **6.00** |
|    4 | US-04    | Submit an internship application      | 13 |  8 |     8 |            29 |  5 | **5.80** |
|    4 | US-07    | Manage internship opportunities       | 13 |  8 |     8 |            29 |  5 | **5.80** |
|    5 | US-03    | Discover internship opportunities     | 13 |  8 |     5 |            26 |  5 | **5.20** |
|    5 | US-08    | Review internship applications        | 13 |  8 |     5 |            26 |  5 | **5.20** |
|    6 | US-11    | Review logbook entries                |  8 |  8 |     8 |            24 |  5 | **4.80** |
|    6 | US-14    | Monitor department placement progress |  8 |  8 |     8 |            24 |  5 | **4.80** |
|    7 | US-16    | Review an attachment report           |  5 |  3 |     5 |            13 |  3 | **4.33** |
|    8 | US-12    | Complete a supervisor evaluation      |  8 |  5 |     8 |            21 |  5 | **4.20** |
|    8 | US-17    | Upload a placement document           |  8 |  5 |     8 |            21 |  5 | **4.20** |
|    9 | US-10    | Manage digital logbook entries        | 13 |  8 |     8 |            29 |  8 | **3.63** |
|   10 | US-15    | Submit an attachment report           |  8 |  5 |     5 |            18 |  5 | **3.60** |
|   10 | US-20    | View the department dashboard         |  8 |  5 |     5 |            18 |  5 | **3.60** |
|   11 | US-19    | Receive workflow notifications        |  5 |  5 |     5 |            15 |  5 | **3.00** |
|   12 | US-21    | Generate department reports           |  5 |  3 |     5 |            13 |  5 | **2.60** |

## 5.4. Prioritisation Rationale

- **US-09, supervisor assignment**, ranks highest because supervision is central to monitoring placements and enables supervisor workflows. Its priority depends on the department confirming assignment rules and the availability of placement records.
- **US-01, US-05, and US-18** score equally. Account registration enables student access, status tracking provides visibility into applications, and controlled document access supports secure review. Delivery order should account for dependencies: a user must have an account and appropriate permissions before accessing records.
- **US-02 and US-06** provide the profile information needed for students and companies to participate effectively. **US-13** is a relatively small step toward supervisor visibility of assigned students.
- **US-04 and US-07** are high-value, time-sensitive workflows that connect student applications to company opportunities. Opportunity management must be available before students can apply.
- **US-03 and US-08** support the discovery and review stages of the application process. Their relative order may change based on the team’s delivery dependencies.
- **US-11 and US-14** support supervision and departmental oversight. They rank above some reporting work because timely progress visibility can help identify issues during an attachment period.
- **US-12 and US-17** have notable risk-reduction value, particularly for keeping evaluation and placement evidence associated with the correct records.
- **US-10** has high business value but also the largest estimated job size because creating, updating, and submitting logbook entries may involve several workflows and policy decisions.
- **US-15 and US-20** have equal scores. Report submission supports completion of the student workflow; dashboards support administrator monitoring. Stakeholders should determine sequencing based on programme needs.
- **US-19** is valuable across roles but is estimated to be less urgent than the workflows that produce the events being communicated.
- **US-21** ranks lowest in this provisional estimate because reporting can depend on the availability and quality of the underlying placement, supervision, and evaluation data. This does not mean reporting is unnecessary; it means its value should be reassessed once reporting deadlines and requirements are confirmed.

## 5.5. Scoring Assumptions and Constraints

- Scores are initial relative estimates and are not based on measured delivery data.
- The backlog includes all 21 stories in the current draft catalogue, US-01 through US-21. Confirm that these are the approved stories before treating the ranking as final.
- Stakeholder representatives should validate business value, time criticality, risk reduction, and opportunity enablement.
- Job-size estimates represent relative effort and uncertainty, not calendar days or person-hours.
- The current estimate assumes that core account, company, opportunity, application, placement, and supervision workflows are within the initial project scope.
- Stories may need to be split, combined, or rewritten as workflows and departmental policies are confirmed.
- Technical dependencies and delivery sequencing may affect the implementation order even when the WSJF scores differ.
- No ranking should be interpreted as approval to implement a story before its requirements and acceptance criteria are validated.

## 5.6. Review and Reprioritisation Plan

1. Confirm the approved user-story list and identifiers.
2. Review the scoring scale with representatives from students, companies, academic supervisors, and department administrators.
3. Validate each story’s business value, time criticality, risk reduction/opportunity enablement, and job size.
4. Record stakeholder decisions and rationale for changed estimates.
5. Identify implementation dependencies and revise sequencing where needed.
6. Recalculate and review WSJF scores when scope, stakeholder needs, or estimates change.
7. Keep this backlog consistent with the approved user stories in the requirements documentation.

## 5.7. Acceptance Criteria Validation

| Acceptance criterion                                                   | Evidence                                                                       |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| All approved user stories are included                                 | The draft includes US-01 through US-21; confirm against the approved catalogue |
| WSJF scoring criteria are documented                                   | Section 2 defines the formula and scoring dimensions                           |
| Each backlog item has a score                                          | Section 3 includes a WSJF score for every listed story                         |
| Backlog items are ranked by priority                                   | Section 3 ranks items and identifies ties                                      |
| Scoring assumptions are documented                                     | Section 5                                                                      |
| Prioritised backlog is ready for inclusion in `docs/requirements.md` | Sections 1–7 provide the method, estimates, rationale, and validation plan    |
- **Verification Method:** Automated integration tests attempting unauthorized access; SAST via GitHub Actions.
