# Internship and Industrial Attachment Portal

## Requirements Specification

**File:** `docs/requirements.md`
**Version:** 2.0 --- Revised draft
**Date:** 26 November 2026
**Status:** Approved

---

## 1. Introduction

### 1.1 Purpose

This document defines the stakeholders, scope, business workflows,
functional requirements, user stories, acceptance criteria,
non-functional requirements, assumptions, constraints, and prioritised
backlog for the Internship and Industrial Attachment Portal. Items
marked pending validation are not yet approved departmental policy.

### 1.2 Problem statement

Internship and industrial attachment coordination involves students,
companies, and university personnel. Disconnected processes can make it
difficult to manage company registration, opportunity publication,
applications, interviews, placements, attachment records, and reporting.
The portal will centralise these workflows, provide role-appropriate
access, and maintain traceable records.

### 1.3 Objectives

1. Enable students to discover opportunities, apply, and track
   application progress.
2. Enable a company representative to manage the company's profile and
   opportunities.
3. Support company-led application decisions, interview scheduling,
   interview outcomes, and formal placement.
4. Allow the University Supervisor to review and confirm company
   registrations.
5. Allow the University Supervisor to prepare and submit reports.
6. Allow the University Administrator to view reports submitted by the
   University Supervisor.
7. Support attachment records, logbooks, and evaluations where their
   exact workflow is confirmed.
8. Protect personal, academic, company, application, and placement
   information.

### 1.4 Primary roles

The system has four primary roles: - Student - Company Representative -
University Supervisor - University Administrator

There is exactly one company-side role: **Company Representative**. Do
not create separate Company Admin, HR Officer, Recruiter, or Company
Supervisor roles.

---

## 2. Scope and Business Workflows

### 2.1 In-scope capabilities

- Student registration and profile management.
- Company registration and University Supervisor review.
- Company profile management after registration confirmation.
- Internship opportunity creation, publication, editing, and closure.
- Student opportunity discovery and application submission.
- Company acceptance or rejection of applications.
- Interview scheduling for accepted applicants.
- Interview completion and outcome recording.
- A separate action to formally place an applicant who passed the
  interview.
- Student visibility of application, interview, and placement
  statuses.
- Documents and attachment records.
- Logbooks, feedback, and evaluations, subject to confirmation of the
  supervision workflow.
- Reports prepared and submitted by the University Supervisor.
- Read-only report viewing by the University Administrator.
- Workflow notifications and audit records.

### 2.2 Company registration workflow

1. The Company Representative submits company registration information.
2. The registration is assigned `Pending Review`.
3. The University Supervisor reviews the registration.
4. The University Supervisor confirms or rejects the company.
5. A confirmed company may manage its profile and publish
   opportunities.
6. A pending or rejected company cannot publish opportunities.

**Business rule:** University confirmation is for company enrolment on
the platform. It is not approval of a student's application or
placement.

### 2.3 Application, interview, and placement workflow

1. A student browses opportunities published by confirmed companies.
2. The student submits an application and required documents.
3. The Company Representative reviews the application.
4. The Company Representative accepts or rejects the applicant.
5. An accepted applicant proceeds to interview scheduling.
6. The Company Representative records the interview details.
7. The interview takes place.
8. The Company Representative records the outcome as `Passed` or
   `Failed`.
9. A passed applicant becomes eligible for formal placement.
10. The Company Representative performs a separate **Formalise
    Placement** action.
11. The system creates the formal placement record and notifies the
    student.

**Critical business rule:** Application acceptance is not placement.
Passing an interview is not placement. A placement exists only after the
Company Representative performs the separate formal-placement action.

### 2.4 University reporting workflow

1. The University Supervisor prepares and submits reports.
2. The University Administrator views reports submitted by the
   University Supervisor.
3. The University Administrator has read-only report access.
4. The University Administrator does not approve company registrations,
   process applications, schedule interviews, record interview
   outcomes, formalise placements, or edit supervisor reports.

### 2.5 Proposed statuses

---

  Record                  Status                  Meaning

---

  Company registration    Pending Review          Submitted and awaiting
                                                  University Supervisor
                                                  review

  Company registration    Confirmed               University Supervisor
                                                  confirmed the company

  Company registration    Rejected                University Supervisor
                                                  rejected the company

  Application             Submitted               Student submitted an
                                                  application

  Application             Rejected                Company rejected the
                                                  application

  Application             Accepted for Interview  Company accepted the
                                                  applicant for interview

  Interview               Scheduled               Interview details have
                                                  been recorded

  Interview               Completed               Interview has taken
                                                  place

  Interview outcome       Passed                  Company recorded a
                                                  successful interview

  Interview outcome       Failed                  Company recorded an
                                                  unsuccessful interview

Placement               Formally Placed         Company completed the
                                                  separate
                                                  formal-placement action
-------------------------------------------------------------------------

Application status, interview status, interview outcome, and placement
status must remain distinct concepts.

---

## 3. Stakeholder Analysis

### 3.1 Student

**Objectives:** Discover opportunities, apply, track application and
interview progress, know when formally placed, and complete required
attachment activities.

**Responsibilities:** Maintain accurate profile information, submit
truthful applications and required documents, attend scheduled
interviews, and maintain logbook entries where required.

**Needs:** Searchable opportunities, clear requirements and deadlines,
application confirmation, transparent status tracking, interview
notifications, and secure document handling.

### 3.2 Company Representative

This is the only company-side role.

**Objectives:** Register the company, maintain company information,
publish opportunities, review applications, accept or reject applicants,
schedule interviews, record interview outcomes, and formally place
successful applicants.

**Responsibilities:** Submit accurate registration information; maintain
the company profile; publish accurate opportunities; review
applications; record decisions; schedule interviews; record outcomes;
and perform the formal-placement action only for applicants who passed.

**Access boundary:** The representative may manage only the company and
records they are authorised to represent. They must not access another
company's applications or private records.

### 3.3 University Supervisor

**Confirmed responsibilities:** - Review company registration
submissions. - Confirm or reject company registrations. - Prepare and
submit reports for university oversight.

**Additional responsibilities requiring confirmation:** The earlier
draft included logbook review, feedback, supervision records, and
student evaluations. Confirm whether these activities belong to the
University Supervisor or another academic supervision arrangement. These
activities must not be confused with company registration confirmation
or company placement decisions.

### 3.4 University Administrator

**Confirmed responsibility:** View reports submitted by the University
Supervisor.

**Access boundary:** Read-only access to reports made available to this
role. The University Administrator does not confirm company
registrations, process student applications, schedule interviews, record
interview outcomes, formalise placements, or edit supervisor reports
unless separately approved.

### 3.5 Stakeholder interaction summary

---

  Role                    Main activities         Outputs

---

  Student                 Register, browse,       Profile, applications,
                          apply, attend           documents, logbooks
                          interviews, track
                          outcomes, complete
                          attachment activities

  Company Representative  Register company,       Company registration,
                          manage profile, publish opportunities,
                          opportunities, decide   decisions, interview
                          applications, schedule  and placement records
                          interviews, record
                          outcomes, formalise
                          placements

  University Supervisor   Review company          Registration decisions
                          registrations;          and reports
                          confirm/reject; prepare
                          reports

University              View submitted reports  Institutional oversight
  Administrator                                   through read-only
                                                  reports
---------------------------------------------------------

---

## 4. Functional Requirements

### 4.1 Authentication and access control

- **FR-AUTH-001:** The system shall authenticate users using valid
  credentials.
- **FR-AUTH-002:** The system shall enforce access according to the
  four assigned roles.
- **FR-AUTH-003:** The system shall prevent users from accessing
  records outside their authorised scope.
- **FR-AUTH-004:** The system shall allow users to sign out securely.

### 4.2 Student accounts

- **FR-STU-001:** The system shall allow students to register.
- **FR-STU-002:** The system shall prevent duplicate student accounts
  according to defined unique identifiers.
- **FR-STU-003:** The system shall allow students to view and update
  permitted profile information.
- **FR-STU-004:** The system shall display each student's applications
  and current statuses.

### 4.3 Company registration

- **FR-CMP-001:** The system shall allow a Company Representative to
  submit company registration information.
- **FR-CMP-002:** A submitted registration shall be assigned
  `Pending Review`.
- **FR-CMP-003:** The system shall allow the University Supervisor to
  view pending registrations.
- **FR-CMP-004:** The system shall allow the University Supervisor to
  confirm or reject a registration.
- **FR-CMP-005:** The system shall record the decision, date, and
  deciding supervisor.
- **FR-CMP-006:** Pending or rejected companies shall not be allowed
  to publish opportunities.
- **FR-CMP-007:** The system shall notify the Company Representative
  of the decision.
- **FR-CMP-008:** The system shall allow the Company Representative to
  maintain permitted company profile information.
- **FR-CMP-009:** The system shall retain company registration status
  history.

### 4.4 Opportunities

- **FR-OPP-001:** A confirmed company shall be able to create an
  internship opportunity.
- **FR-OPP-002:** The Company Representative shall be able to edit
  permitted opportunity details.
- **FR-OPP-003:** The Company Representative shall be able to publish
  an opportunity.
- **FR-OPP-004:** The Company Representative shall be able to close an
  opportunity.
- **FR-OPP-005:** Students shall be able to view published
  opportunities.
- **FR-OPP-006:** Opportunity details shall include requirements,
  instructions, and deadlines where provided.
- **FR-OPP-007:** The system shall prevent new applications to closed
  or expired opportunities.

### 4.5 Applications

- **FR-APP-001:** Students shall be able to apply to available
  opportunities.
- **FR-APP-002:** The system shall validate required application
  information.
- **FR-APP-003:** Each application shall be associated with its
  student and opportunity.
- **FR-APP-004:** Duplicate applications shall be prevented where
  policy disallows them.
- **FR-APP-005:** The Company Representative shall be able to view
  applications for their company's opportunities.
- **FR-APP-006:** The Company Representative shall be able to accept
  an applicant for interview.
- **FR-APP-007:** The Company Representative shall be able to reject
  an application.
- **FR-APP-008:** The system shall record the decision, date, and
  deciding representative.
- **FR-APP-009:** The system shall notify the student of the decision.
- **FR-APP-010:** Students shall be able to view application statuses.

### 4.6 Interviews

- **FR-INT-001:** The Company Representative shall be able to schedule
  an interview only for an application accepted for interview.
- **FR-INT-002:** The system shall record interview date, time, and
  instructions/details provided.
- **FR-INT-003:** The student shall be able to view interview details.
- **FR-INT-004:** The system shall notify the student of interview
  scheduling or changes.
- **FR-INT-005:** The Company Representative shall be able to record
  that an interview was completed.
- **FR-INT-006:** The Company Representative shall be able to record
  the outcome as `Passed` or `Failed`.
- **FR-INT-007:** The system shall prevent outcome recording before
  interview completion, except through an authorised correction
  process.
- **FR-INT-008:** The system shall notify the student when the outcome
  is recorded.

### 4.7 Formal placement

- **FR-PLC-001:** The Company Representative shall be able to formally
  place an applicant only when the interview outcome is `Passed`.
- **FR-PLC-002:** The system shall provide a separate Formalise
  Placement action.
- **FR-PLC-003:** Passing an interview shall not automatically create
  a placement.
- **FR-PLC-004:** The system shall record the student, company,
  opportunity, application, representative, and formal-placement date.
- **FR-PLC-005:** The system shall update the student's view to
  `Formally Placed`.
- **FR-PLC-006:** The system shall notify the student when placement
  is formalised.
- **FR-PLC-007:** The system shall prevent a rejected application or
  failed interview from being formally placed through the standard
  workflow.
- **FR-PLC-008:** The system shall retain application, interview, and
  placement status history.

### 4.8 Attachment, logbooks, and evaluations

The project brief includes logbooks and evaluations. Exact
responsibility assignment must be validated. - **FR-ATT-001:** The
system shall associate attachment records with the relevant student and
formal placement. - **FR-LOG-001:** Students shall be able to create and
submit logbook entries for an eligible placement. - **FR-LOG-002:**
Students shall be able to update entries while they remain editable. -
**FR-LOG-003:** The system shall retain submission status and
timestamps. - **FR-LOG-004:** An authorised supervisor shall be able to
view permitted logbook entries if this responsibility is confirmed. -
**FR-LOG-005:** An authorised supervisor shall be able to provide
feedback or request revisions if confirmed. - **FR-EVAL-001:** The
system shall support student evaluations if the department confirms the
evaluation process and responsible role.

### 4.9 Reports

- **FR-RPT-001:** The University Supervisor shall be able to prepare
  and submit reports.
- **FR-RPT-002:** The system shall retain report author, submission
  date, reporting period, and status.
- **FR-RPT-003:** The University Administrator shall be able to view
  reports submitted by the University Supervisor.
- **FR-RPT-004:** The University Administrator's report access shall
  be read-only.

### 4.10 Documents and notifications

- **FR-DOC-001:** Authorised users shall be able to upload documents
  to permitted records.
- **FR-DOC-002:** The system shall validate permitted file types and
  file-size limits.
- **FR-DOC-003:** Document access shall be restricted to authorised
  users.
- **FR-NOT-001:** The system shall notify users about relevant
  workflow events.
- **FR-NOT-002:** Notifications shall identify the event and any
  required action.
- **FR-NOT-003:** Notifications shall not disclose confidential
  information to unauthorised recipients.

---

## 5. User Stories and Gherkin Acceptance Criteria

### US-01 --- Student registration

**As a** student, **I want** to register for an account, **so that** I
can access the portal.

```gherkin
Scenario: Valid registration
  Given I am not signed in and do not already have an account
  When I submit valid registration information
  Then my student account is created
  And I receive confirmation

Scenario: Duplicate registration
  Given an account already exists using my unique details
  When I submit another registration with those details
  Then the portal rejects the duplicate
  And explains how I can access the existing account
```

### US-02 --- Student profile management

**As a** student, **I want** to view and update my profile, **so that**
my information remains accurate.

```gherkin
Scenario: Valid profile update
  Given I am signed in as a student
  When I save valid profile changes
  Then the updated information is displayed

Scenario: Invalid profile update
  Given I am signed in as a student
  When I submit incomplete or invalid information
  Then the portal identifies the fields requiring correction
  And retains my previous valid information
```

### US-03 --- Opportunity discovery

**As a** student, **I want** to browse and search opportunities, **so
that** I can find suitable internships.

```gherkin
Scenario: Matching opportunities exist
  Given confirmed companies have published opportunities
  When I search or filter the catalogue
  Then matching published opportunities are displayed
  And I can view their details

Scenario: No matching opportunities
  Given I search the opportunity catalogue
  When no opportunity matches my criteria
  Then the portal displays a no-results message
```

### US-04 --- Application submission

**As a** student, **I want** to apply for an available opportunity, **so
that** the company can consider my application.

```gherkin
Scenario: Complete application
  Given I am signed in and the opportunity is open
  And I have supplied the required information
  When I submit the application
  Then the application is recorded
  And I receive confirmation

Scenario: Deadline has passed
  Given the opportunity deadline has passed
  When I attempt to apply
  Then the portal prevents submission
  And explains that applications are closed
```

### US-05 --- Application tracking

**As a** student, **I want** to track my applications, **so that** I
know their progress.

```gherkin
Scenario: Student views applications
  Given I have submitted applications
  When I open my application list
  Then I see each application's current status
  And can view its available details

Scenario: No applications
  Given I have not submitted an application
  When I open my application list
  Then the portal indicates that no applications are available
```

### US-06 --- Company registration

**As a** Company Representative, **I want** to register my company, **so
that** the University Supervisor can review it for platform enrolment.

```gherkin
Scenario: Valid company registration
  Given I have supplied all required company information
  When I submit the registration
  Then the registration is saved as Pending Review
  And it becomes available to the University Supervisor

Scenario: Incomplete company registration
  Given required company information is missing
  When I attempt to submit the registration
  Then the portal identifies the missing information
  And does not submit it for review
```

### US-07 --- Company registration review

**As a** University Supervisor, **I want** to confirm or reject company
registrations, **so that** only confirmed companies can publish
opportunities.

```gherkin
Scenario: Supervisor confirms company
  Given a company registration is Pending Review
  When I review and confirm it
  Then its status becomes Confirmed
  And the decision is recorded
  And the Company Representative is notified

Scenario: Supervisor rejects company
  Given a company registration is Pending Review
  When I reject it
  Then its status becomes Rejected
  And the decision is recorded
  And the Company Representative is notified
```

### US-08 --- Company profile management

**As a** Company Representative, **I want** to maintain my company
profile, **so that** students can see accurate company information.

```gherkin
Scenario: Confirmed company updates profile
  Given my company registration is Confirmed
  When I save valid profile changes
  Then the updated profile is associated with my company

Scenario: Unconfirmed company attempts publication
  Given my company registration is Pending Review or Rejected
  When I attempt to make the company publicly available
  Then the portal prevents publication until confirmation
```

### US-09 --- Opportunity management

**As a** Company Representative, **I want** to create and manage
opportunities, **so that** students can discover and apply.

```gherkin
Scenario: Confirmed company publishes opportunity
  Given my company is Confirmed
  And I have entered valid opportunity details
  When I publish the opportunity
  Then it becomes visible in the catalogue

Scenario: Unconfirmed company publishes opportunity
  Given my company is not Confirmed
  When I attempt to publish an opportunity
  Then the portal prevents publication
  And explains that company confirmation is required
```

### US-10 --- Application decision

**As a** Company Representative, **I want** to accept or reject
applications, **so that** suitable applicants can proceed to interview.

```gherkin
Scenario: Company accepts applicant
  Given an application has been submitted to my company's opportunity
  When I accept the applicant for interview
  Then the status becomes Accepted for Interview
  And the student is notified

Scenario: Company rejects applicant
  Given I am reviewing an application to my company's opportunity
  When I reject the application
  Then the status becomes Rejected
  And the student is notified
```

### US-11 --- Interview scheduling

**As a** Company Representative, **I want** to schedule interviews for
accepted applicants, **so that** I can assess them before placement.

```gherkin
Scenario: Interview is scheduled
  Given an application is Accepted for Interview
  When I save valid interview details
  Then the interview is recorded as Scheduled
  And the student can view the details
  And the student is notified

Scenario: Interview for rejected applicant
  Given an application is Rejected
  When I attempt to schedule an interview
  Then the portal prevents the action
```

### US-12 --- Interview outcome

**As a** Company Representative, **I want** to record interview
outcomes, **so that** the result is formally captured.

```gherkin
Scenario: Applicant passes
  Given the interview has been completed
  When I record the outcome as Passed
  Then the outcome is saved
  And the applicant becomes eligible for the separate placement action
  And the student is notified

Scenario: Applicant fails
  Given the interview has been completed
  When I record the outcome as Failed
  Then the outcome is saved
  And the applicant cannot proceed to formal placement through the standard workflow
  And the student is notified
```

### US-13 --- Formal placement

**As a** Company Representative, **I want** to formally place an
applicant who passed, **so that** the placement is officially recorded.

```gherkin
Scenario: Company formalises placement
  Given the interview outcome is Passed
  And no formal placement has been recorded
  When I perform the separate Formalise Placement action
  Then a formal placement record is created
  And the student, company, opportunity, representative, and date are recorded
  And the student is marked Formally Placed
  And the student is notified

Scenario: Passing does not automatically place
  Given the interview outcome is Passed
  And I have not performed Formalise Placement
  When the student views the application
  Then the portal shows Passed
  And does not show Formally Placed

Scenario: Failed applicant cannot be placed
  Given the interview outcome is Failed
  When I attempt to formalise placement
  Then the portal prevents the action
```

### US-14 --- Student progress visibility

**As a** student, **I want** to view application, interview, and
placement progress, **so that** I understand my current stage.

```gherkin
Scenario: Student views progress
  Given I have an application with interview activity
  When I open its details
  Then I can distinguish application decision, interview status, interview outcome, and placement status

Scenario: Passed but not placed
  Given I passed the interview
  And the company has not formalised my placement
  When I view the application
  Then the portal shows Passed
  And does not show Formally Placed
```

### US-15 --- Digital logbook

**As a** student, **I want** to create and submit logbook entries, **so
that** I can document my attachment activities.

```gherkin
Scenario: Submit logbook entry
  Given I have an active formal placement
  When I submit a complete logbook entry
  Then it is saved against my placement
  And I can view its status

Scenario: Update editable entry
  Given my logbook entry is still editable
  When I save valid changes
  Then the updated entry is displayed
```

### US-16 --- Supervisor logbook review (pending responsibility confirmation)

**As an** authorised supervisor, **I want** to review permitted logbook
entries, **so that** student activity can be monitored where this is
part of the approved supervision process.

```gherkin
Scenario: Authorised review
  Given logbook review is a confirmed supervisor responsibility
  And I am authorised to access the student's placement
  When I open a submitted entry
  Then I can view the permitted information
  And provide feedback if that permission is enabled

Scenario: Unauthorised review
  Given I do not have permission to access the student's logbook
  When I attempt to open it
  Then the portal denies access
```

### US-17 --- Supervisor report submission

**As a** University Supervisor, **I want** to prepare and submit
reports, **so that** the university has records for oversight.

```gherkin
Scenario: Submit report
  Given I am signed in as a University Supervisor
  And the required reporting information is available
  When I submit a complete report
  Then the report is saved with its author and submission date
  And it becomes available to authorised University Administrators

Scenario: Incomplete report
  Given required report information is missing
  When I attempt to submit the report
  Then the portal identifies missing information
  And does not mark the report as submitted
```

### US-18 --- Administrator views reports

**As a** University Administrator, **I want** to view supervisor
reports, **so that** I can review institutional information without
changing the records.

```gherkin
Scenario: View submitted report
  Given a University Supervisor has submitted a report
  When I open the reports area
  Then I can view reports made available to my role
  And the report is read-only

Scenario: Attempt to edit report
  Given I am viewing a submitted report
  When I attempt to edit it
  Then the portal prevents the modification
  And the original report remains unchanged
```

### US-19 --- Document handling

**As an** authorised user, **I want** to upload or access permitted
documents, **so that** application and attachment evidence is handled
securely.

```gherkin
Scenario: Upload permitted document
  Given I am authorised to update the relevant record
  And the file meets permitted type and size rules
  When I upload the document
  Then it is attached to the correct record
  And I receive confirmation

Scenario: Unauthorised document access
  Given I do not have permission to access a document
  When I attempt to open or download it
  Then the portal denies access
  And the document is not disclosed
```

### US-20 --- Workflow notifications

**As a** portal user, **I want** to receive relevant notifications, **so
that** I can respond to workflow events.

```gherkin
Scenario: Interview notification
  Given my application has been accepted for interview
  When the company schedules an interview
  Then I receive the available interview details

Scenario: Formal placement notification
  Given I passed the interview
  When the company formally places me
  Then I receive confirmation that my placement is formalised
```

### US-21 --- Administrator report filtering

**As a** University Administrator, **I want** to filter submitted
supervisor reports, **so that** I can review relevant information.

```gherkin
Scenario: Filter available reports
  Given reports are available to my role
  When I select an available reporting period or category
  Then matching submitted reports are displayed
  And I can open them in read-only mode

Scenario: No reports available
  Given no reports have been submitted or made available
  When I open the reports area
  Then the portal indicates that no reports are currently available
```

---

## 6. Non-Functional Requirements

The six NFRs below retain the previous draft's measurable targets where
practical. Technology assumptions are aligned with the agreed stack:
React, Vite, TypeScript, Tailwind CSS, FastAPI, Python 3.11+,
PostgreSQL, Redis, Celery, Docker, and GitHub Actions. Targets remain
proposed until validated against deployment capacity.

### NFR-01 --- Performance efficiency: response time

- **ISO/IEC 25010:** Performance Efficiency --- Time Behaviour.
- **Requirement:** The system shall respond within defined limits
  under normal test load.
- **Target:** p95 response time ≤ 500 ms for standard read endpoints
  and ≤ 1,000 ms for complex report/dashboard queries.
- **Condition:** Test with up to 100 concurrent virtual users using
  representative data.
- **Verification:** k6 load tests and recorded response-time
  percentiles.

### NFR-02 --- Reliability: availability

- **ISO/IEC 25010:** Reliability --- Availability.
- **Requirement:** The deployed system should remain accessible during
  agreed university operating hours.
- **Target:** 99.5% availability during 08:00--18:00 GMT,
  Monday--Friday, measured monthly.
- **Condition:** Planned maintenance must be documented separately.
- **Verification:** Monitor `/health` every five minutes and calculate
  monthly availability.
- **Note:** This is a proposed target, not a hosting-provider
  guarantee.

### NFR-03 --- Performance efficiency: capacity

- **ISO/IEC 25010:** Performance Efficiency --- Capacity.
- **Requirement:** The system shall support expected peak usage
  without unacceptable degradation.
- **Target:** Load-test up to 500 concurrent virtual users, with
  application-server CPU below 70% during the defined steady-state
  test.
- **File target:** CV/document uploads up to 5 MB per file, if
  confirmed as policy.
- **Verification:** k6 load/stress tests; record CPU, memory, response
  time, and error rate.
- **Note:** Validate the 500-user target and file limit against
  expected usage and hosting budget.

### NFR-04 --- Reliability: backup and recovery

- **ISO/IEC 25010:** Reliability --- Recoverability.
- **Requirement:** The system shall protect persisted records and
  support restoration after failure.
- **Target:** Database backups at least every 24 hours; RPO ≤ 24
  hours; RTO ≤ 2 hours.
- **Condition:** Backup storage must be protected separately from the
  primary database.
- **Verification:** Document backup/restore procedures and conduct a
  restore drill in a non-production environment.

### NFR-05 --- Maintainability and operational monitoring

- **ISO/IEC 25010:** Maintainability --- Modularity and Testability.
- **Requirement:** The backend shall expose health information and
  produce structured application logs.
- **Target:** `/health` returns HTTP 200 when healthy; application
  errors are recorded in structured logs; domain-code branch coverage
  is at least 70%.
- **Condition:** Logs must not expose passwords, tokens, or
  unnecessary personal information.
- **Verification:** Automated health tests, log inspection, and CI
  coverage gate.
- **Stack alignment:** Use Python/FastAPI-compatible logging rather
  than assuming Node.js Winston/Morgan.

### NFR-06 --- Security: access control and confidentiality

- **ISO/IEC 25010:** Security --- Confidentiality, Integrity,
  Authenticity, Accountability.
- **Requirement:** The system shall enforce role-based access for
  Student, Company Representative, University Supervisor, and
  University Administrator.
- **Target:** Protected endpoints and document operations reject
  unauthenticated and unauthorised requests. Use HTTP 401 for
  unauthenticated requests and HTTP 403 for authenticated users
  lacking permission. Passwords shall use an approved adaptive hashing
  algorithm such as bcrypt or Argon2.
- **Condition:** Enforce access control server-side. Isolate company
  records and student data by role and ownership.
- **Verification:** Automated role-based integration tests, static
  analysis, dependency scanning, and secret scanning in GitHub
  Actions.
- **Privacy:** Design personal-data handling with Ghana's Data
  Protection Act, 2012 (Act 843) in mind; confirm retention, consent,
  access, and disclosure rules.

---

## 7. Prioritised Product Backlog --- WSJF

### 7.1 Method

**WSJF = Cost of Delay ÷ Job Size**
**Cost of Delay = Business Value + Time Criticality + Risk Reduction /
Opportunity Enablement**

Use the relative modified Fibonacci scale: 1 (very low), 2 (low), 3
(moderate-low), 5 (moderate), 8 (high), 13 (very high).

- **BV:** Contribution to stakeholder needs and project outcomes.
- **TC:** Cost of delaying the item.
- **RR/OE:** Risk reduction or enablement of other work.
- **JS:** Relative effort, complexity, and uncertainty.

### 7.2 Provisional dependency-aware sequence

The numerical WSJF scores from the previous draft were based on a
different role model and story catalogue. They should not be copied as
validated scores. Rescore all 21 revised stories with the team before
final ranking.

---

     Suggested sequence Story            Backlog item     Dependency

---

                      1 US-01            Student          Authentication/account
                                         registration     model

                      2 US-06            Company          Authentication/company
                                         registration     data model

                      3 US-07            Supervisor       Company registration
                                         confirms company
                                         registration

                      4 US-08            Company profile  Company confirmed
                                         management

                      5 US-09            Opportunity      Confirmed company
                                         management

                      6 US-03            Opportunity      Published opportunities
                                         discovery

                      7 US-04            Application      Student account and
                                         submission       published opportunity

                      8 US-10            Company          Submitted application
                                         application
                                         decision

                      9 US-11            Interview        Application accepted for
                                         scheduling       interview

                     10 US-12            Record interview Interview completed
                                         outcome

                     11 US-13            Formal placement Interview outcome passed

                     12 US-05            Application      Application/interview
                                         status tracking  workflow

                     13 US-02            Student profile  Student account

                     14 US-14            Student progress Application and
                                         visibility       placement records

                     15 US-15            Digital logbooks Formal placement and
                                                          confirmed policy

                     16 US-16            Supervisor       Confirmed supervisor
                                         logbook review   responsibilities

                     17 US-17            Supervisor       Report definitions/data
                                         report
                                         submission

                     18 US-18            Administrator    Submitted reports
                                         views reports

                     19 US-19            Document         Record ownership and
                                         handling         permissions

                     20 US-20            Workflow         Defined workflow events
                                         notifications

21 US-21            Administrator    Report catalogue and
                                         report filtering submitted reports
---------------------------------------------------------------------------

### 7.3 Dependencies

- A company must be confirmed before it publishes opportunities.
- A published opportunity must exist before a student can apply.
- An application must exist before the company can review it.
- An application must be accepted for interview before interview
  scheduling.
- An interview must be completed before its outcome is recorded.
- A Passed interview outcome is required before the Formalise
  Placement action.
- Passing an interview does not automatically create a placement.
- A formal placement should exist before placement-dependent logbook
  activity.
- A supervisor report must be submitted before it appears in the
  administrator's report view.
- Notifications follow authoritative workflow events; they do not
  replace status records.

### 7.4 WSJF review procedure

1. Confirm the revised stories and acceptance criteria.
2. Agree the scoring scale.
3. Score BV, TC, RR/OE, and JS.
4. Calculate Cost of Delay and WSJF.
5. Record the rationale for scores.
6. Document dependencies separately from ranking.
7. Revisit estimates when scope or stakeholder needs change.
8. Keep the backlog aligned with the approved requirements.

---

## 8. Assumptions

1. There are four primary roles: Student, Company Representative,
   University Supervisor, University Administrator.
2. There is one company-side role only.
3. University Supervisor confirmation applies to company registration,
   not student applications or placements.
4. The Company Representative accepts/rejects applications, schedules
   interviews, records outcomes, and formalises placements.
5. Formal placement is a separate action after a Passed interview
   outcome.
6. The University Administrator has read-only access to reports
   submitted by the University Supervisor.
7. The exact student-supervision duties of the University Supervisor
   require confirmation.
8. Departmental eligibility, document, logbook, evaluation, and
   reporting policies may vary.
9. Ghana's Data Protection Act, 2012 (Act 843) is relevant to
   personal-data handling.
10. Synthetic data shall be used in development and demonstration
    environments.
11. Unconfirmed requirements remain proposals, not approved decisions.

---

## 9. Constraints

1. The initial release must remain within the capstone scope and
   schedule.
2. Real student records, CVs, credentials, and evaluation data must not
   be committed to the repository.
3. External university-system integration is not confirmed for the
   initial release.
4. Automated recruitment, ranking, or placement decisions are outside
   the confirmed scope.
5. Role-based access must be enforced by the backend.
6. The agreed technology stack is:
   - Frontend: React, Vite, TypeScript, Tailwind CSS.
   - Backend: FastAPI, Python 3.11+.
   - Database: PostgreSQL.
   - Background jobs/cache: Redis and Celery.
   - Containerisation: Docker and Docker Compose.
   - CI/CD: GitHub Actions.
7. Departmental policies should be configurable where appropriate.

---

## 10. Out of Scope

Unless separately approved: - Multiple company-side roles. - University
approval of individual student applications. - University confirmation
of student placements. - University Administrator editing or approving
supervisor reports. - Automatic placement after an interview is
passed. - Automated recruitment or rejection decisions. - Payroll and
salary management. - Automated employment contracts or electronic
signatures. - External student-information-system integration. -
AI-assisted CV matching. - Placement decisions without a human Company
Representative action. - Organisation-wide reporting outside authorised
university access.

---

## 11. Unresolved Questions

1. What company information and documents are required for
   registration?
2. Can a rejected company correct and resubmit its registration?
3. Does company confirmation expire or remain valid until revoked?
4. What fields are required for an internship opportunity?
5. Can students apply to multiple opportunities simultaneously?
6. Can students withdraw applications, and at which stages?
7. What interview details must be recorded?
8. Can companies reschedule or cancel interviews?
9. Can an interview outcome be corrected after submission, and who may
   authorise it?
10. What additional details are required to formalise a placement (start
    date, end date, role, location)?
11. Can a company cancel or reverse a formal placement?
12. What happens if a student passes an interview but the company does
    not formalise placement?
13. Who assigns academic supervisors to formally placed students?
14. Does the University Supervisor also review logbooks and evaluations,
    or is there a separate academic supervisor role?
15. What logbook fields, submission frequency, and review process are
    required?
16. What report types must the University Supervisor prepare?
17. Can the University Administrator download reports, or only view
    them?
18. What notification channels are required?
19. What file types and maximum sizes are permitted?
20. What retention period applies to applications, interviews,
    placements, logbooks, and reports?
21. How are multiple placements or attachment periods handled?
22. What offline or low-connectivity behaviour is required?

---

## 12. Requirements Validation and Approval

### 12.1 Validation approach

Validate the requirements with representatives of Students, Company
Representatives, University Supervisors, and University Administrators.

The validation sessions should: 1. Walk through company registration and
University Supervisor confirmation. 2. Confirm that university
confirmation is only for company enrolment. 3. Walk through student
application, company acceptance/rejection, interview scheduling, and
outcome recording. 4. Demonstrate the separate formal-placement action
after a Passed interview. 5. Confirm the University Administrator's
read-only report access. 6. Confirm who owns logbook review, student
supervision, and evaluation. 7. Review permissions and personal-data
boundaries. 8. Record decisions, unresolved questions, owners, and
dates. 9. Update requirements and diagrams based on validated decisions.
10. Obtain relevant stakeholder and project-team approval.

### 12.2 Validation status

---

  Area                                Status

---

  Four primary roles                  Revised based on project-team
                                      clarification; stakeholder
                                      validation pending

  One Company Representative role     Confirmed as intended role model by
                                      project team

  University Supervisor confirms      Confirmed as intended workflow by
  company registration                project team

  Company accepts/rejects             Confirmed as intended workflow by
  applications                        project team

  Interview scheduling and outcome    Confirmed as intended workflow by
                                      project team

  Separate formal-placement action    Confirmed as intended workflow by
                                      project team

  University Administrator read-only  Confirmed as intended access model
  report access                       by project team

  Logbook/evaluation ownership        Pending clarification

  NFR targets and hosting assumptions Proposed; technical validation
                                      required

Numerical WSJF scores               Must be rescored against revised
                                      stories
---------------------------------------------

Do not label the requirements fully stakeholder-approved until
validation and approvals have actually occurred.

---

## 13. Requirements Traceability

  User story                           Related functional requirements

---

  US-01 Student registration           FR-AUTH-001, FR-STU-001, FR-STU-002
  US-02 Student profile                FR-STU-003
  US-03 Opportunity discovery          FR-OPP-005, FR-OPP-006
  US-04 Application submission         FR-APP-001--FR-APP-004
  US-05 Application tracking           FR-STU-004, FR-APP-009, FR-APP-010
  US-06 Company registration           FR-CMP-001, FR-CMP-002
  US-07 Registration review            FR-CMP-003--FR-CMP-009
  US-08 Company profile                FR-CMP-008
  US-09 Opportunity management         FR-OPP-001--FR-OPP-007
  US-10 Application decision           FR-APP-005--FR-APP-009
  US-11 Interview scheduling           FR-INT-001--FR-INT-004
  US-12 Interview outcome              FR-INT-005--FR-INT-008
  US-13 Formal placement               FR-PLC-001--FR-PLC-008
  US-14 Progress visibility            FR-STU-004, FR-APP-010, FR-PLC-005
  US-15 Digital logbook                FR-LOG-001--FR-LOG-003
  US-16 Supervisor logbook review      FR-LOG-004, FR-LOG-005
  US-17 Supervisor reports             FR-RPT-001, FR-RPT-002
  US-18 Administrator report viewing   FR-RPT-003, FR-RPT-004
  US-19 Document handling              FR-DOC-001--FR-DOC-003
  US-20 Notifications                  FR-NOT-001--FR-NOT-003
  US-21 Report filtering               FR-RPT-003, FR-RPT-004

### M1 deliverable coverage

---

  Handbook requirement                Evidence

---

  Stakeholders                        Section 3

  At least 12 user stories with       Section 5 contains 21
  Gherkin criteria

  At least 6 measurable ISO/IEC 25010 Section 6 contains 6
  NFRs

  WSJF/MoSCoW prioritised backlog     Section 7; numerical rescoring
                                      outstanding

System context map                  Separate artefact,
                                      e.g. `docs/architecture/context-map.md`
--------------------------------------------

---

## 14. Change Log

---

  Version                 Date                    Changes

---

  1.0                     Previous draft          Initial combined
                                                  stakeholder analysis,
                                                  user stories, NFRs, and
                                                  WSJF backlog

2.0                     26 November 2026        Corrected four-role
                                                  model; defined
                                                  University Supervisor
                                                  company-registration
                                                  confirmation;
                                                  restricted University
                                                  Administrator to
                                                  read-only reports;
                                                  added company-led
                                                  application decisions,
                                                  interviews, outcomes,
                                                  and separate formal
                                                  placement; aligned
                                                  stack assumptions;
                                                  reorganised
                                                  requirements and
                                                  traceability
--------------------------------------------------------------

**End of document.**
