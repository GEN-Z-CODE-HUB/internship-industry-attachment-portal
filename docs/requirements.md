# University Internship and Industrial Attachment Management Portal
## Requirements Documentation

**Project Code:** P10  
**Course:** DCIT 415 – Advanced Software Engineering  
**Academic Year:** 2026/2027  
**Semester:** First Semester  
**Institution:** University of Ghana  
**Project Team:** GEN-Z CODE HUB  
**Document Version:** 1.0  
**Document Status:** Draft for Team Review  
**Date:** 21 November 2026

---

## 1. Introduction

### 1.1 Purpose

This document defines the functional and non-functional requirements of the University Internship and Industrial Attachment Management Portal.

It provides a shared reference for the project team during software design, development, database implementation, testing and project evaluation.

### 1.2 Project Background

Industrial attachment gives students an opportunity to gain practical experience in professional working environments. However, coordinating internship opportunities, applications, placement records, logbooks, academic supervision and performance evaluations involves several stakeholders.

When these activities are managed through disconnected processes, tracking student progress and maintaining consistent records can become difficult.

The proposed portal provides a centralised digital platform connecting students, companies, academic supervisors and departmental administrators.

### 1.3 Project Objectives

The system aims to:

1. Provide students with a central platform for discovering and applying for internship opportunities.
2. Enable companies to publish internship opportunities and manage applications.
3. Allow students to document their industrial attachment activities through digital logbooks.
4. Enable academic supervisors to review logbooks and evaluate assigned students.
5. Provide departmental administrators with tools for managing internship-related records and monitoring placement progress.
6. Improve the accessibility, organisation and traceability of internship information.
7. Generate useful reports to support departmental decision-making.

### 1.4 Project Scope

**In scope**

- Role-based authentication and access control.
- Student and company profile management.
- Internship opportunity creation, discovery and management.
- Student internship applications and application tracking.
- Student placement records.
- Academic supervisor assignment.
- Digital logbook creation and submission.
- Supervisor reviews and feedback.
- Student performance evaluations.
- Departmental dashboards and reports.
- Document upload and management.
- In-application notifications.

**Out of scope for the initial release**

- Payroll and salary processing.
- Employee recruitment after internship completion.
- Online payment processing.
- Video conferencing and virtual interviews.
- Full learning management system functionality.
- Automated university academic grading.
- Native Android and iOS applications.
- Advanced AI-based CV-to-internship matching.

AI-assisted CV-to-posting matching with bias checking may be considered as a future enhancement, subject to feasibility and available resources.

---

## 2. Stakeholder Analysis

### 2.1 Stakeholder Identification

| Stakeholder | Interest and Responsibility | Influence |
|---|---|---|
| Students | Find opportunities, apply and document attachment activities. | High |
| Companies | Publish opportunities and review applications. | High |
| Academic Supervisors | Monitor assigned students and evaluate performance. | High |
| Department Administrators | Manage departmental records, assignments and reports. | High |
| Project Team | Analyse, design, develop and test the system. | High |
| Course Lecturer / Evaluator | Assess project quality and deliverables. | High |
| University / Department | Benefit from improved attachment coordination. | High |

### 2.2 Stakeholder Needs

**Students:** An accessible and straightforward way to discover opportunities, submit applications, maintain logbooks and monitor application progress.

**Companies:** An organised process for publishing internship opportunities, reviewing student applications and updating application decisions.

**Academic Supervisors:** A convenient way to monitor assigned students, review logbooks and provide timely feedback.

**Department Administrators:** Accurate records, visibility into placement progress, supervisor assignment capabilities and useful departmental reports.

**Project Evaluators:** A functional system supported by clear requirements, architecture, implementation evidence and testing.

### 2.3 Stakeholder Communication

The project team will use:

- Microsoft Teams for team meetings and communication.
- GitHub Issues for requirements and task tracking.
- GitHub Pull Requests for reviewing and integrating contributions.
- Project documentation in the repository for maintaining decisions and records.

The team's regular meetings are scheduled for Sundays at 8:00 PM.

---

## 3. Functional Requirements

The following requirements define the expected behaviour of the system. Each requirement retains its existing identifier for traceability.

### 3.1 Authentication and Access Control

| ID | Requirement |
|---|---|
| FR-001 | The system shall allow registered users to sign in using their authorised email address and password. |
| FR-002 | The system shall restrict access to system features and information according to the user's assigned role. |
| FR-003 | The system shall manage authenticated user sessions and prevent unauthorised access to protected resources. |
| FR-004 | The system shall allow users to securely terminate their authenticated sessions. |

### 3.2 Student Management

| ID | Requirement |
|---|---|
| FR-005 | The system shall allow students to view and update permitted personal and academic profile information. |
| FR-006 | The system shall allow authorised departmental administrators to view and manage student records. |

### 3.3 Company and Internship Management

| ID | Requirement |
|---|---|
| FR-007 | The system shall allow authorised company representatives to maintain their organisation's profile information. |
| FR-008 | The system shall allow company representatives to create internship postings containing position details, descriptions, requirements, location and application deadlines. |
| FR-009 | The system shall allow authorised company representatives to view, update and manage their internship postings. |
| FR-010 | The system shall allow students to browse available internship opportunities. |
| FR-011 | The system shall allow students to search and filter opportunities using relevant attributes such as position, company, industry and location. |

### 3.4 Internship Application Management

| ID | Requirement |
|---|---|
| FR-012 | The system shall allow eligible students to submit applications for available internship opportunities. |
| FR-013 | The system shall allow students to upload supporting application documents where required. |
| FR-014 | The system shall allow authorised company representatives to access and review applications submitted to their organisation. |
| FR-015 | The system shall allow authorised company representatives to update application statuses. |
| FR-016 | The system shall allow students to view the status of their submitted applications. |

### 3.5 Placement Management

| ID | Requirement |
|---|---|
| FR-017 | The system shall maintain placement information for students whose internship applications have resulted in confirmed placements. |
| FR-018 | The system shall allow authorised departmental administrators to assign academic supervisors to students. |
| FR-019 | The system shall allow students and their assigned academic supervisors to view relevant placement information according to their access permissions. |

### 3.6 Logbook Management

| ID | Requirement |
|---|---|
| FR-020 | The system shall allow students to create weekly logbook entries documenting activities performed during industrial attachment. |
| FR-021 | The system shall allow students to submit completed logbook entries for academic supervisor review. |
| FR-022 | The system shall allow assigned academic supervisors to access and review submitted logbook entries. |
| FR-023 | The system shall allow academic supervisors to provide feedback and either approve an entry or request revisions. |
| FR-024 | The system shall maintain a record of submitted logbook entries and their review statuses. |

### 3.7 Student Evaluation

| ID | Requirement |
|---|---|
| FR-025 | The system shall allow authorised academic supervisors to complete evaluations for students under their supervision. |
| FR-026 | The system shall maintain evaluation records for authorised users to access according to their permissions. |

### 3.8 Department Administration and Reporting

| ID | Requirement |
|---|---|
| FR-027 | The system shall provide departmental administrators with an overview of internship-related activities and records. |
| FR-028 | The system shall allow departmental administrators to monitor student placement statuses and attachment progress. |
| FR-029 | The system shall generate departmental reports using available student, company, application and placement data. |
| FR-030 | The system shall allow authorised administrators to filter reports using supported parameters such as academic period, programme and placement status. |

### 3.9 Notifications

| ID | Requirement |
|---|---|
| FR-031 | The system shall notify relevant students when their application status changes. |
| FR-032 | The system shall notify students when their submitted logbook entries have been reviewed or require revision. |
| FR-033 | The system shall provide relevant notifications to users about important activities affecting their accounts or responsibilities. |

---

## 4. User Stories and Gherkin Acceptance Criteria

The following twelve user stories represent the four primary user groups identified in the SRS.

### US-001: Student Authentication

**As a** student,  
**I want to** sign in securely,  
**so that** I can access my internship information.

**Scenario: Successful login**

```gherkin
Given I have a registered student account
When I provide my correct email and password
Then I should be authenticated
And I should be redirected to my student dashboard
```

**Scenario: Invalid login**

```gherkin
Given I am on the login page
When I provide incorrect credentials
Then the system should reject the login
And display an appropriate error message
```

### US-002: Browse Internship Opportunities

**As a** student,  
**I want to** browse available internship opportunities,  
**so that** I can identify suitable placements.

```gherkin
Feature: Browse internship opportunities

Scenario: View available opportunities
Given I am an authenticated student
When I open the internship opportunities page
Then the system should display available opportunities
And show relevant information for each opportunity
```

### US-003: Search Opportunities

**As a** student,  
**I want to** search and filter internship opportunities,  
**so that** I can find opportunities matching my interests.

```gherkin
Feature: Search internship opportunities

Scenario: Search by keyword
Given internship opportunities exist
When I enter a company name or position keyword
Then the system should display matching opportunities
```

### US-004: Submit an Application

**As a** student,  
**I want to** apply for an internship opportunity,  
**so that** I can be considered for placement.

```gherkin
Feature: Internship application

Scenario: Successful application
Given I am an authenticated student
And the opportunity is accepting applications
When I complete the application form
And submit the required information
Then the system should record my application
And display a submission confirmation
```

### US-005: Track Applications

**As a** student,  
**I want to** view my submitted applications,  
**so that** I can monitor their progress.

```gherkin
Feature: Application tracking

Scenario: View application status
Given I have submitted an internship application
When I open my applications page
Then the system should display my application
And show its current status
```

### US-006: Manage Internship Postings

**As a** company representative,  
**I want to** create internship postings,  
**so that** students can discover available opportunities.

```gherkin
Feature: Internship posting management

Scenario: Create an internship posting
Given I am an authenticated company representative
When I complete the internship posting form
And submit valid information
Then the system should save the posting
And make it available according to its publication status
```

### US-007: Review Applications

**As a** company representative,  
**I want to** review student applications,  
**so that** I can identify suitable applicants.

```gherkin
Feature: Application review

Scenario: View submitted applications
Given students have applied to my company's posting
When I open the applications page
Then I should see applications belonging to my company
And I should be able to inspect their submitted information
```

### US-008: Update Application Status

**As a** company representative,  
**I want to** update application statuses,  
**so that** students can be informed about application decisions.

```gherkin
Feature: Application status management

Scenario: Update application status
Given I am reviewing an application
When I select a permitted status
And confirm the change
Then the system should update the application status
And notify the relevant student
```

### US-009: Create Logbook Entries

**As a** student undertaking industrial attachment,  
**I want to** record my weekly activities,  
**so that** I can maintain an accurate attachment logbook.

```gherkin
Feature: Logbook entry creation

Scenario: Create a weekly entry
Given I have an active placement
When I complete the weekly logbook form
And save the entry
Then the system should store the entry
And associate it with my student account
```

### US-010: Review Logbook Entries

**As an** academic supervisor,  
**I want to** review submitted logbook entries,  
**so that** I can monitor students' industrial attachment activities.

```gherkin
Feature: Logbook review

Scenario: Review a submitted entry
Given a student assigned to me has submitted a logbook entry
When I open the entry
Then I should be able to inspect its contents
And provide feedback
And approve it or request revisions
```

### US-011: Evaluate Students

**As an** academic supervisor,  
**I want to** evaluate students under my supervision,  
**so that** I can document their industrial attachment performance.

```gherkin
Feature: Student evaluation

Scenario: Submit a student evaluation
Given I am authorised to evaluate the selected student
When I complete the evaluation form
And submit the evaluation
Then the system should save the evaluation record
And associate it with the student
```

### US-012: Generate Departmental Reports

**As a** department administrator,  
**I want to** generate internship and placement reports,  
**so that** I can monitor the department's industrial attachment programme.

```gherkin
Feature: Departmental reporting

Scenario: Generate a placement report
Given placement records are available
When I select the relevant report filters
And request a report
Then the system should generate a report
And display the corresponding placement information
```

---

## 5. Non-Functional Requirements

The following proposed targets define the system's expected quality attributes. They must be validated by the team before implementation.

| ID | Quality Attribute | Requirement | Measurement / Target |
|---|---|---|---|
| NFR-001 | Performance Efficiency | The system shall respond promptly to normal user requests. | At least 95% of standard API requests should complete within 2 seconds under the agreed test load. |
| NFR-002 | Performance Efficiency | The system shall support concurrent users. | Support at least 100 concurrent simulated users during performance testing without critical service failure. |
| NFR-003 | Reliability | The deployed application shall remain available for normal use. | Target at least 99% monthly availability, excluding planned maintenance. |
| NFR-004 | Security | The system shall enforce role-based access control. | 100% of defined protected endpoint authorisation tests must pass. |
| NFR-005 | Security | The system shall protect data in transit. | All production application traffic must use HTTPS. |
| NFR-006 | Usability | The system shall provide an understandable and consistent interface. | At least 80% of representative usability-test participants should complete selected core tasks without assistance. |
| NFR-007 | Compatibility | The system shall work across supported modern browsers and device sizes. | Core workflows must pass tests on current Chrome, Firefox and Edge, plus responsive mobile and tablet viewports. |
| NFR-008 | Maintainability | The system shall follow consistent coding standards and automated quality checks. | All pull requests must pass configured linting and automated tests before merging. |
| NFR-009 | Accessibility | The system shall support accessible interaction. | Core workflows should meet applicable WCAG 2.2 Level AA criteria, verified through automated and manual checks. |
| NFR-010 | Recoverability | The system shall support recovery of persistent application data. | A documented backup and restoration procedure must be tested, with a proposed recovery point objective of 24 hours. |

### 5.1 Additional Quality Expectations

**Performance:** The application should provide responsive interaction for normal operations, including browsing opportunities, submitting applications and viewing logbooks.

**Security:** The system shall implement secure authentication, role-based access control, password hashing using an appropriate secure algorithm, input validation, protection against common web application vulnerabilities, secure document access, session management and security logging for important operations.

**Reliability and Availability:** Important operations should provide clear error messages and avoid unintended duplicate submissions.

**Usability and Accessibility:** Navigation, forms, status indicators and feedback should be consistent and accessible to users with different levels of technical experience.

**Maintainability:** The codebase should be modular, readable, documented and testable. Automated checks should be integrated into the development workflow.

**Scalability:** The application architecture should support future increases in users, internship postings, applications and logbook records without requiring a complete redesign.

---

## 6. External Interface Requirements

### 6.1 User Interface

The system shall provide a responsive and role-specific web interface.

The interface shall:

- Provide clear navigation for each user role.
- Use consistent typography, colours and layout patterns.
- Display understandable feedback messages.
- Provide form validation and error messages.
- Display loading and empty states where appropriate.
- Support keyboard navigation for essential interactions.
- Provide readable tables, forms and dashboards.

### 6.2 Software Interfaces

| Component | Purpose |
|---|---|
| React Frontend | User interaction and presentation |
| FastAPI Backend | Business logic and application APIs |
| PostgreSQL | Persistent relational data storage |
| Redis | Caching and task queue infrastructure |
| Celery | Background task processing |
| GitHub Actions | Automated development and delivery checks |

The frontend will communicate with the backend through HTTP-based APIs.

### 6.3 Hardware Interfaces

No specialised hardware is required. Users will access the system through internet-connected desktop computers, laptops, tablets and smartphones.

### 6.4 Communication Interfaces

The application shall use HTTPS for secure communication in deployed environments. The frontend and backend shall exchange data through structured API requests and responses.

---

## 7. Data Requirements

### 7.1 Core Data Entities

| Entity | Description |
|---|---|
| User | Stores account and authentication-related information. |
| Student | Stores student-specific academic information. |
| Company | Stores company profile information. |
| Internship Posting | Stores internship opportunity details. |
| Application | Stores student applications and their statuses. |
| Placement | Stores confirmed student placement information. |
| Academic Supervisor | Stores supervisor-related information. |
| Supervisor Assignment | Associates academic supervisors with students. |
| Logbook Entry | Stores weekly student activity records. |
| Logbook Review | Stores supervisor feedback and review decisions. |
| Evaluation | Stores student performance evaluation records. |
| Notification | Stores relevant system notifications. |
| Document | Stores metadata and references for uploaded documents. |

### 7.2 Data Relationships

The principal relationships include:

- A student may submit multiple internship applications.
- A company may publish multiple internship opportunities.
- An internship posting may receive multiple applications.
- A student may have a confirmed placement.
- An academic supervisor may be assigned to multiple students.
- A student may create multiple logbook entries.
- A logbook entry may have review records.
- A student may have evaluation records.
- Users may receive multiple notifications.

Detailed entity relationships and database constraints will be defined during database design.

### 7.3 Data Integrity

The system shall:

- Assign unique identifiers to records.
- Enforce appropriate relationships between records.
- Validate required fields before saving information.
- Prevent invalid application and placement references.
- Maintain appropriate timestamps for important records.
- Restrict modification of records according to user permissions.

### 7.4 Document Management

The system shall support document uploads for relevant application and logbook activities.

Uploaded documents shall:

- Be associated with the relevant user or record.
- Be validated for permitted file types and sizes.
- Be stored securely.
- Be accessible only to authorised users.
- Be protected against unauthorised modification or access.

The final permitted file formats, size limits and retention rules must be confirmed during requirements validation.

### 7.5 Privacy and Data Protection

The system shall handle personal and academic information responsibly.

It shall collect only information necessary for its functions, restrict access to authorised users, protect personal information during transmission and storage, avoid exposing student documents to unauthorised users, support appropriate retention and deletion policies, and follow applicable requirements of Ghana's Data Protection Act, 2012 (Act 843).

---

## 8. System Context Map

The portal interacts with four primary external user groups.

```mermaid
flowchart TD
    Student[Student]
    Company[Company Representative]
    Supervisor[Academic Supervisor]
    Admin[Department Administrator]

    Portal[Internship and Industrial Attachment Portal]

    Student -->|Browse opportunities, apply, submit logbooks| Portal
    Portal -->|Application updates, feedback, notifications| Student

    Company -->|Publish opportunities, review applications| Portal
    Portal -->|Applicant information and application records| Company

    Supervisor -->|Review logbooks and submit evaluations| Portal
    Portal -->|Assigned students and logbook submissions| Supervisor

    Admin -->|Manage records, assignments and reports| Portal
    Portal -->|Departmental information and analytics| Admin
```

### 8.1 Proposed High-Level Architecture

The system will use a client-server architecture with distinct presentation, application and data layers.

**Presentation Layer**
- React
- TypeScript
- Tailwind CSS

**Application Layer**
- FastAPI
- Authentication and authorisation
- Business logic
- API endpoints
- Background task integration

**Data Layer**
- PostgreSQL
- Redis
- Secure document storage

**Background Processing**
- Celery workers for supported asynchronous operations.

The architecture should support separation of frontend and backend responsibilities, modular backend services, centralised access control, consistent API responses, reliable data persistence, automated testing, containerised deployment and future feature expansion.

Detailed architecture diagrams, deployment design and Architecture Decision Records (ADRs) will be maintained separately under `docs/architecture/` and `docs/adr/`.

---

## 9. Prioritised Requirements Backlog

### 9.1 Prioritisation Method

The original SRS uses the MoSCoW method. For this consolidated requirements document, the team will use Weighted Shortest Job First (WSJF) to compare the relative priority of implementation work.

The WSJF formula is:

**WSJF = Cost of Delay / Job Size**

Where:

**Cost of Delay = Business Value + Time Criticality + Risk Reduction / Opportunity Enablement**

For the initial assessment, the team may use a relative scale of 1 to 5 for each factor, where 1 represents low importance and 5 represents high importance.

A higher WSJF score indicates that an item should generally be considered earlier, subject to technical dependencies and team agreement.

### 9.2 Proposed Initial Backlog

The following is a provisional prioritisation proposal for team review. The values are estimates for discussion and are not approved team estimates.

| Work Item | Business Value | Time Criticality | Risk Reduction / Opportunity Enablement | Job Size | Provisional WSJF |
|---|---:|---:|---:|---:|---:|
| Authentication and access control (FR-001–FR-004) | 5 | 5 | 5 | 3 | 5.00 |
| Student and company profiles (FR-005–FR-007) | 4 | 4 | 3 | 2 | 5.50 |
| Internship posting and discovery (FR-008–FR-011) | 5 | 4 | 3 | 3 | 4.00 |
| Application submission and tracking (FR-012–FR-016) | 5 | 5 | 4 | 3 | 4.67 |
| Placement and supervisor assignment (FR-017–FR-019) | 5 | 4 | 4 | 3 | 4.33 |
| Logbook management and review (FR-020–FR-024) | 5 | 4 | 4 | 3 | 4.33 |
| Student evaluation (FR-025–FR-026) | 4 | 3 | 3 | 2 | 5.00 |
| Departmental dashboard and reporting (FR-027–FR-030) | 4 | 3 | 3 | 3 | 3.33 |
| Notifications (FR-031–FR-033) | 3 | 3 | 2 | 2 | 4.00 |
| Document management and security | 4 | 4 | 5 | 3 | 4.33 |

*The provisional WSJF figures are calculated using the formula above. They must be reviewed and agreed upon by the project team before being treated as the official implementation order.*

### 9.3 MoSCoW Scope Reference

The original scope classification is retained as a reference:

**Must Have**
- User authentication and role-based access control.
- Student and company profile management.
- Internship posting creation and management.
- Opportunity browsing and search.
- Student application submission.
- Company application review and status updates.
- Placement records.
- Supervisor assignment.
- Digital logbook creation and submission.
- Supervisor logbook reviews and feedback.
- Student evaluations.
- Departmental dashboard and reports.
- Secure document handling.

**Should Have**
- In-application notifications.
- Advanced report filtering.
- Application history and activity tracking.
- Additional usability and accessibility improvements.

**Could Have**
- Enhanced dashboard analytics.
- Additional reporting formats.
- Advanced search capabilities.
- AI-assisted CV-to-internship matching with bias checking, subject to feasibility.

**Won't Have Now**
- Payroll processing.
- Online payment processing.
- Native mobile applications.
- Video conferencing.
- Automated academic grading.
- Full recruitment and employee management functionality.

---

## 10. Assumptions, Constraints and Dependencies

### 10.1 Assumptions

1. Users will have access to an internet-connected device.
2. Students will have valid identifying and academic information.
3. Companies will provide accurate internship opportunity information.
4. Academic supervisors will be assigned to students by authorised departmental personnel.
5. Users will have the necessary permissions to access their respective functions.
6. The department will define the policies governing internship eligibility, placement approval and evaluation.
7. The system will operate as a web-based application.

### 10.2 Constraints

1. The project must be completed within the DCIT 415 academic project timeline.
2. The implementation must use the agreed technology stack.
3. The project must follow the course handbook's milestone and submission requirements.
4. Development must be managed through the team's GitHub repository.
5. The system must protect personal and academic information.
6. Available development resources and deployment infrastructure may limit the initial release.

### 10.3 Dependencies

- Availability of the development and deployment environment.
- Availability of PostgreSQL and Redis services.
- Access to reliable internet connectivity.
- Availability of representative test users and sample data.
- Agreement on departmental internship policies.
- Availability of the necessary hosting infrastructure.
- Team completion and integration of assigned project tasks.

### 10.4 Open Questions Requiring Stakeholder Confirmation

The following matters must be resolved before the requirements can be considered final:

1. Will student and company accounts be created by administrators, or will self-registration be supported?
2. What criteria determine whether a student is eligible to apply for an internship?
3. Does a company acceptance automatically create a confirmed placement, or is departmental approval also required?
4. Can students apply to multiple opportunities simultaneously?
5. What is the approved logbook submission frequency?
6. What evaluation criteria and grading scales will academic supervisors use?
7. Can logbook entries be edited after submission, and under what conditions?
8. What documents are compulsory for student applications?
9. What are the departmental rules for assigning and changing academic supervisors?
10. What report formats and academic-period filters are required?
11. What are the permitted document file formats, maximum sizes and retention rules?
12. What are the final WSJF estimates and agreed implementation priorities?

These questions should be resolved through stakeholder consultation and recorded in the requirements change history.

---

## 11. Requirements Validation and Acceptance

### 11.1 Validation Approach

The requirements will be validated through:

- Stakeholder review.
- Team review.
- User story and acceptance-criteria inspection.
- Requirements consistency checks.
- UI prototype walkthroughs.
- Traceability checks.
- Requirements prioritisation review.

### 11.2 Acceptance Conditions

The requirements documentation will be considered ready for implementation when:

1. All four primary user groups have been represented.
2. The core system scope has been agreed upon.
3. At least 12 user stories have been documented with Gherkin acceptance criteria.
4. At least 6 measurable non-functional requirements have been defined.
5. The requirements have been prioritised.
6. The system context map has been reviewed.
7. Open questions have been identified and assigned for resolution.
8. The team has reviewed and approved the document.

### 11.3 Requirements Traceability

Each functional and non-functional requirement must have a unique identifier.

The team should maintain traceability between:

- Stakeholder needs.
- Functional requirements.
- User stories.
- Design components.
- Implementation tasks.
- Test cases.

This will make it possible to verify that every approved requirement is implemented and tested.

### 11.4 Change Management

Changes to approved requirements must be documented.

Each proposed change should include:

- Requirement identifier.
- Description of the change.
- Reason for the change.
- Impact on scope, schedule and architecture.
- Approval or rejection decision.

The project team will track changes using GitHub Issues and update the requirements document through reviewed pull requests.

---

## 12. Document Review and Approval

| Role | Name | Approval Status |
|---|---|---|
| Project Lead / Technical Lead | Kwame Mensah Anni | Pending |
| Co-Team Lead / Product Owner | Matthew Cecil Kwesi Yalley | Pending |
| Team Members | GEN-Z CODE HUB | Pending |
| Course Lecturer / Evaluator | To be confirmed | Pending |

**Document Status:** Draft for Team Review

The document should only be marked approved after the Technical Lead, Product Owner and relevant team members have reviewed the requirements and confirmed the outstanding decisions.

---

## 13. Appendix

### Appendix A: Proposed User Roles and Permissions

| Capability | Student | Company | Supervisor | Administrator |
|---|---|---|---|---|
| Manage own profile | Yes | Yes | Yes | Yes |
| Browse opportunities | Yes | No | No | Yes |
| Publish opportunities | No | Yes | No | Yes |
| Submit applications | Yes | No | No | No |
| Review applications | No | Yes | No | Yes |
| View own placement | Yes | No | Assigned students | Yes |
| Create logbook entries | Yes | No | No | No |
| Review logbooks | No | No | Assigned students | Yes |
| Submit evaluations | No | No | Assigned students | Yes |
| Manage student records | No | No | No | Yes |
| Assign supervisors | No | No | No | Yes |
| View departmental reports | No | No | No | Yes |

### Appendix B: Proposed Application Statuses

| Status | Description |
|---|---|
| Submitted | Application has been successfully submitted. |
| Under Review | Application is being assessed. |
| Shortlisted | Applicant has been selected for further consideration. |
| Accepted | Company has accepted the applicant. |
| Rejected | Application was unsuccessful. |

### Appendix C: Proposed Logbook Statuses

| Status | Description |
|---|---|
| Draft | Student is still preparing the entry. |
| Submitted | Entry has been sent for supervisor review. |
| Approved | Supervisor has approved the entry. |
| Revision Requested | Supervisor has requested changes. |

---

**End of Document**
