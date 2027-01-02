
# Quality Attribute Scenarios — Internship and Industrial Attachment Portal

| Document Information | Details                                                                                                           |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Issue                | #26 — M2-05: Identify and Develop Quality-Attribute Scenarios                                                    |
| Milestone            | M2 — Architecture                                                                                                |
| Version              | 1.0                                                                                                               |
| Status               | Draft — Pending Team Review                                                                                      |
| Date                 | 28 November 2026                                                                                                  |
| Related Documents    | `docs/requirements.md`, `docs/architecture/c4-level-2.md`, `docs/architecture/c4-level-3.md`, `docs/adr/` |

---

## 1. Introduction

### 1.1 Purpose

This document identifies the most important quality attributes of the Internship and Industrial Attachment Management Portal and translates them into measurable architecture scenarios.

Quality attributes describe how well a system performs its required functions under particular conditions. They influence architectural decisions involving performance, reliability, security, usability, maintainability, and scalability.

The purpose of this document is to establish realistic situations that could challenge the portal and define how the system should respond.

Each scenario specifies:

1. **Source:** The person, system, or event that generates the stimulus.
2. **Stimulus:** The event or condition that challenges the system.
3. **Environment:** The conditions under which the stimulus occurs.
4. **Artifact:** The system component or area affected.
5. **Response:** The expected system behaviour.
6. **Response Measure:** The measurable criteria used to evaluate the response.

The scenarios will guide architectural design, implementation, testing, and quality evaluation.

### 1.2 Scope

The scenarios cover the following quality attributes:

- Performance efficiency.
- Reliability and availability.
- Security.
- Usability.
- Maintainability.
- Scalability.

They are based primarily on the six non-functional requirements in `docs/requirements.md`.

Where an additional measurable target is proposed because the requirements document does not define one, it is explicitly labelled as a proposed target requiring team validation.

### 1.3 Architectural Context

The portal uses the following agreed technology direction:

| Layer                    | Technology                            |
| ------------------------ | ------------------------------------- |
| Frontend                 | React, Vite, TypeScript, Tailwind CSS |
| Backend                  | FastAPI, Python 3.11+                 |
| Primary database         | PostgreSQL                            |
| Background processing    | Celery                                |
| Message broker and cache | Redis                                 |
| Containerisation         | Docker and Docker Compose             |
| CI/CD                    | GitHub Actions                        |

The backend follows a modular monolith architecture. Its functional components include authentication, user management, company registration, opportunities, applications, interviews, placements, logbooks, reporting, documents, and notifications.

The architecture uses PostgreSQL as the authoritative business-data store. Redis supports background-job brokering and caching where appropriate.

---

## 2. Quality Attribute Prioritisation

The following attributes have been selected based on the portal's business workflows, operational requirements, security boundaries, and expected usage.

| Quality Attribute            | Priority | Reason                                                                                                                         |
| ---------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Security                     | Critical | The portal handles personal, academic, company, application, and placement information.                                        |
| Reliability and Availability | Critical | Users must be able to access important workflows during university operating hours, and persisted records must be recoverable. |
| Performance Efficiency       | High     | Students and company representatives need responsive access to opportunities, applications, and reports.                       |
| Scalability                  | High     | The portal must support increased usage during peak internship application periods.                                            |
| Maintainability              | High     | The team must be able to modify, test, and extend the application without introducing unnecessary regressions.                 |
| Usability                    | High     | Students and university/company users must be able to complete workflows accurately and understand their current status.       |

Priorities are qualitative design priorities, not measured system results.

---

## 3. Performance Efficiency Scenarios

Performance efficiency concerns the response time and resource utilisation of the system when processing requests.

The main performance requirements are defined in NFR-01 and NFR-03.

### QA-PERF-01: Opportunity Catalogue Response Time

**Related requirement:** NFR-01

| Scenario Element | Description                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Source           | Student                                                                                                                  |
| Stimulus         | The student searches or browses published internship opportunities.                                                      |
| Environment      | Normal operating conditions with up to 100 concurrent virtual users and representative opportunity records.              |
| Artifact         | React frontend, FastAPI API, opportunity module, and PostgreSQL database.                                                |
| Response         | The system retrieves matching published opportunities and returns the results without unnecessary delay.                 |
| Response Measure | The 95th percentile (p95) response time for standard read endpoints must be ≤ 500 ms under the defined test conditions. |

**Architectural implications:**

- Implement database indexes for frequently queried opportunity fields.
- Use pagination for opportunity catalogue results.
- Avoid retrieving unnecessary fields.
- Optimise database queries.
- Use caching where it provides measurable benefit.
- Keep request-processing logic efficient.
- Measure response-time percentiles during load testing.

**Verification:**

Use k6 to simulate up to 100 concurrent virtual users. Record p50, p95, p99 response times and error rates.

### QA-PERF-02: Complex Report and Dashboard Queries

**Related requirement:** NFR-01

| Scenario Element | Description                                                                                                       |
| ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| Source           | University Supervisor                                                                                             |
| Stimulus         | The supervisor requests a report or dashboard containing aggregated portal information.                           |
| Environment      | Normal operating conditions with representative historical records and up to 100 concurrent virtual users.        |
| Artifact         | Reporting component, API application, and PostgreSQL database.                                                    |
| Response         | The system retrieves and processes the required information and returns the report or dashboard results.          |
| Response Measure | The p95 response time for complex report/dashboard queries must be ≤ 1,000 ms under the defined test conditions. |

**Architectural implications:**

- Optimise aggregation queries.
- Use appropriate database indexes.
- Avoid unnecessary repeated database queries.
- Retrieve only the information needed for the requested report.
- Consider asynchronous report generation when a report is too expensive to produce within a normal request.
- Use pagination or filtering for large result sets.

**Verification:**

Execute representative dashboard and reporting queries under the defined 100-user load test. Measure p95 response time and database resource utilisation.

---

## 4. Reliability and Availability Scenarios

Reliability concerns the ability of the system to operate correctly and recover from failures.

Availability concerns whether the system remains accessible when users need it.

The main requirements are NFR-02 and NFR-04.

### QA-REL-01: Portal Availability During University Operating Hours

**Related requirement:** NFR-02

| Scenario Element | Description                                                                                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student, Company Representative, University Supervisor, or University Administrator                                                                                             |
| Stimulus         | A user attempts to access a portal function during university operating hours.                                                                                                  |
| Environment      | Normal production or staging operation during 08:00–18:00 GMT, Monday–Friday.                                                                                                 |
| Artifact         | Web application, API application, database connectivity, and supporting infrastructure.                                                                                         |
| Response         | The portal remains accessible and responds to valid requests. Service failures are detected and recorded.                                                                       |
| Response Measure | Monthly availability must be at least 99.5% during the defined operating hours, excluding separately documented planned maintenance according to the agreed measurement policy. |

**Architectural implications:**

- Expose a health endpoint.
- Monitor service availability.
- Separate health monitoring from normal business operations.
- Use controlled application error handling.
- Configure appropriate service restart and recovery behaviour.
- Monitor database connectivity and other critical dependencies.
- Document deployment and recovery procedures.
- Avoid unnecessary single points of failure where deployment capacity permits.

**Verification:**

Monitor `/health` at five-minute intervals and calculate monthly availability during the defined operating window.

The 99.5% target is a proposed service objective, not a guarantee provided by the hosting provider.

### QA-REL-02: Database Backup and Recovery

**Related requirement:** NFR-04

| Scenario Element | Description                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------------- |
| Source           | Database failure, infrastructure failure, or authorised recovery administrator.                           |
| Stimulus         | The primary database becomes unavailable or persisted data must be restored after a failure.              |
| Environment      | The deployed system experiences a failure requiring database restoration.                                 |
| Artifact         | PostgreSQL database, backup storage, and recovery procedures.                                             |
| Response         | The system restores the latest valid protected backup and resumes normal operation after recovery checks. |
| Response Measure | Database backups must occur at least every 24 hours; RPO must be ≤ 24 hours; RTO must be ≤ 2 hours.     |

**Architectural implications:**

- Configure automated database backups.
- Store backups separately from the primary database.
- Restrict access to backup files.
- Document database restoration procedures.
- Verify backup integrity.
- Conduct restoration drills in a non-production environment.
- Monitor backup completion and failures.

**Verification:**

Perform a database restoration drill. Record the backup timestamp, restored data point, recovery start time, recovery completion time, and validation results.

The restoration test must demonstrate compliance with the proposed RPO and RTO targets.

### QA-REL-03: Background Task Failure

**Related architecture:** ADR-003 — Celery and Redis

| Scenario Element | Description                                                                                                                                                                      |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Celery worker or Redis broker failure.                                                                                                                                           |
| Stimulus         | A notification or report-generation task cannot be processed because the worker or broker becomes temporarily unavailable.                                                       |
| Environment      | The API application is running, but background-processing infrastructure is experiencing a failure.                                                                              |
| Artifact         | Notification component, Background Job Adapter, Redis broker, and Celery worker.                                                                                                 |
| Response         | The application records the task-dispatch or processing failure, applies the configured recovery/retry strategy, and avoids silently treating an uncompleted task as successful. |
| Response Measure | Failed tasks must be observable through logs or task monitoring; configured retries must be applied; repeated execution must not create duplicate business effects.              |

**Architectural implications:**

- Separate background task execution from API request processing.
- Configure task retry policies.
- Monitor worker availability and queue health.
- Design retryable tasks to be idempotent.
- Keep authoritative business records in PostgreSQL.
- Record task failures and outcomes.
- Define a recovery procedure for tasks that cannot be completed.

**Verification:**

Simulate worker unavailability and a recoverable task failure. Confirm that the failure is observable and that recovery does not produce duplicate business records or notifications.

**Prototype policy:** Recoverable task failures receive at most three retries with exponential backoff capped at 60 seconds. Permanent failures are logged and not retried. Tasks must be safe to execute more than once; see [Background Task Resilience](./background-task-resilience.md). Production notification delivery limits and recovery expectations remain subject to team agreement.
**Note:** A numerical task-completion time and retry limit have not been specified in the requirements. These should be agreed upon after the team defines the notification and reporting service expectations.

---

## 5. Security Scenarios

Security protects the confidentiality, integrity, authenticity, and accountability of system information.

The main requirement is NFR-06.

### QA-SEC-01: Unauthorised Access to Protected Records

**Related requirement:** NFR-06

| Scenario Element | Description                                                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An unauthenticated or authenticated user attempting an unauthorised action.                                                                                               |
| Stimulus         | The user attempts to access a protected resource or perform an operation outside their assigned role or ownership permissions.                                            |
| Environment      | Normal operation, including attempts to access another student's records, another company's applications, or restricted administrative functions.                         |
| Artifact         | Authentication component, authorisation component, API endpoints, and protected database records.                                                                         |
| Response         | The API rejects the request without disclosing protected information. Unauthenticated requests receive HTTP 401; authenticated users without permission receive HTTP 403. |
| Response Measure | All defined role-and-resource permission test cases must produce the expected allow/deny result. No unauthorised test case may retrieve or modify protected data.         |

**Architectural implications:**

- Enforce server-side authorisation.
- Apply role-based access control.
- Validate resource ownership.
- Deny access by default where permission is not established.
- Centralise reusable authorisation policies.
- Protect API endpoints and document retrieval operations.
- Maintain audit information for sensitive business decisions.
- Avoid relying on frontend restrictions as security controls.

**Important role boundaries:**

- Only the University Supervisor confirms or rejects company registrations.
- Only the Company Representative performs company-side application decisions, interview scheduling, interview outcome recording, and formal placement.
- The University Administrator has read-only access to submitted reports.
- Students must not access another student's private applications or logbook records.
- Company Representatives must not access another company's private records.

**Verification:**

Create automated integration tests covering the role-permission matrix and resource ownership checks. Test both allowed and forbidden operations.

### QA-SEC-02: Protection of Passwords and Authentication Information

**Related requirement:** NFR-06

| Scenario Element | Description                                                                                                                                                                 |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An unauthorised individual attempting to obtain authentication information, or a user submitting credentials.                                                               |
| Stimulus         | The system receives login credentials or stores authentication information.                                                                                                 |
| Environment      | Normal account registration, authentication, database storage, and application logging.                                                                                     |
| Artifact         | Authentication component, database, configuration, and logging infrastructure.                                                                                              |
| Response         | Passwords are processed using an approved adaptive password-hashing algorithm. Authentication secrets are not exposed through responses, logs, or unauthorised data access. |
| Response Measure | Stored passwords must not be plaintext; the configured password-hashing algorithm must be verified; automated security checks must detect prohibited secret exposure.       |

**Architectural implications:**

- Use an approved adaptive hashing algorithm such as Argon2 or bcrypt.
- Never store plaintext passwords.
- Keep secrets outside source control.
- Restrict access to authentication data.
- Avoid logging credentials, tokens, or passwords.
- Use secure transport for authentication requests.
- Apply secure session or token handling.

**Verification:**

Inspect authentication storage and application logs. Run automated secret scanning and relevant security tests.

### QA-SEC-03: Secure Document Access

**Related requirements:** NFR-06 and FR-DOC-003

| Scenario Element | Description                                                                                                                                                      |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An authenticated user attempting to access an uploaded document.                                                                                                 |
| Stimulus         | The user requests a document associated with a record they are not authorised to access.                                                                         |
| Environment      | Normal portal operation with multiple students and company records.                                                                                              |
| Artifact         | Document Management Component, Storage Adapter, authorisation component, and document storage.                                                                   |
| Response         | The system verifies the user's permissions before returning the file or generating access to it. Unauthorised requests are denied without exposing the document. |
| Response Measure | All unauthorised document-access test cases must be denied, and no protected file contents or unrestricted storage references may be disclosed.                  |

**Architectural implications:**

- Store document metadata separately from file contents.
- Validate document ownership and permissions before retrieval.
- Avoid public document-storage access.
- Validate permitted file types and file sizes.
- Use controlled download mechanisms.
- Protect storage credentials.
- Keep sensitive file information out of application logs.

**Verification:**

Test document upload and retrieval with authorised and unauthorised accounts. Confirm that unauthorised requests cannot retrieve file contents.

---

## 6. Usability Scenarios

Usability concerns how effectively and efficiently users can interact with the portal and complete their tasks.

The current six NFRs do not define numerical usability targets. Therefore, the following targets are proposed for team review rather than treated as existing approved requirements.

### QA-USA-01: Successful Completion of Core User Workflows

**Related requirements:** Functional requirements and user stories across the portal.

| Scenario Element | Description                                                                                                                                                                        |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student, Company Representative, University Supervisor, or University Administrator.                                                                                               |
| Stimulus         | The user attempts to complete a core workflow using the portal interface.                                                                                                          |
| Environment      | Usability testing with representative users using the supported browser environment.                                                                                               |
| Artifact         | React frontend, navigation, forms, dashboards, and workflow status displays.                                                                                                       |
| Response         | The interface presents clear actions, understandable feedback, validation messages, and visible workflow statuses that allow the user to complete the intended task.               |
| Response Measure | Proposed target: at least 90% of representative test participants complete their assigned core tasks without assistance. Critical workflow errors should be recorded and reviewed. |

**Architectural implications:**

- Provide role-specific dashboards.
- Use consistent navigation and terminology.
- Provide clear form labels and validation feedback.
- Show application, interview, and placement statuses separately.
- Confirm important actions before irreversible operations.
- Provide clear error messages and recovery guidance.
- Avoid exposing actions that are irrelevant to the user's role.

**Verification:**

Conduct usability testing with representative users from the four roles. Record task completion, errors, assistance required, and user feedback.

### QA-USA-02: Accessible Navigation and Form Interaction

**Related quality consideration:** Web accessibility and inclusive usability.

| Scenario Element | Description                                                                                                                                              |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A user navigating with a keyboard or assistive technology.                                                                                               |
| Stimulus         | The user attempts to navigate the portal, complete forms, and operate interactive controls without relying solely on a mouse.                            |
| Environment      | Supported browsers with keyboard-only navigation and relevant assistive technologies.                                                                    |
| Artifact         | Frontend components, form controls, navigation, labels, focus management, and error messages.                                                            |
| Response         | The interface exposes meaningful labels, logical focus order, keyboard-operable controls, and understandable validation feedback.                        |
| Response Measure | Proposed target: all critical workflows are keyboard-operable, and the team conducts an accessibility review against WCAG 2.2 Level AA success criteria. |

**Architectural implications:**

- Use semantic HTML elements.
- Provide accessible labels for controls.
- Maintain visible keyboard focus.
- Ensure forms expose validation errors clearly.
- Provide meaningful text alternatives where required.
- Avoid controls that depend exclusively on mouse interaction.
- Test important workflows using keyboard navigation and assistive technologies.

**Verification:**

Perform a manual keyboard-accessibility review and automated accessibility checks. Evaluate applicable WCAG 2.2 Level AA criteria.

**Note:** This is a proposed accessibility target. It is not an existing numerical usability NFR in the requirements document.

---

## 7. Maintainability Scenarios

Maintainability concerns how easily developers can understand, modify, test, and extend the application.

The primary requirement is NFR-05.

### QA-MAINT-01: Modification of an Existing Functional Module

**Related requirement:** NFR-05
**Related architecture:** ADR-001 and M2-03

| Scenario Element | Description                                                                                                                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A developer assigned to modify an existing portal feature.                                                                                                                                    |
| Stimulus         | A change is requested in one functional area, such as opportunity management or application processing.                                                                                       |
| Environment      | Normal development using the modular monolith architecture and the team's GitHub pull-request workflow.                                                                                       |
| Artifact         | Relevant application module, shared interfaces, automated tests, and CI pipeline.                                                                                                             |
| Response         | The developer can identify the responsible module, implement the change, run relevant tests, and submit the change without unnecessary modifications to unrelated modules.                    |
| Response Measure | Proposed target: a change confined to one functional module should not require changes to unrelated modules unless a documented dependency exists. All relevant tests must pass before merge. |

**Architectural implications:**

- Maintain clear module boundaries.
- Separate API routes, business logic, and persistence.
- Avoid circular dependencies.
- Use consistent naming and coding standards.
- Maintain reusable interfaces.
- Document significant architectural changes.
- Require code review for integration into `develop`.

**Verification:**

Review a sample feature change and inspect its pull request, modified files, module dependencies, and automated test results.

### QA-MAINT-02: Detection of Code Regressions

**Related requirement:** NFR-05

| Scenario Element | Description                                                                                                                                                             |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A developer submitting a code change.                                                                                                                                   |
| Stimulus         | A pull request introduces a modification that may affect existing behaviour.                                                                                            |
| Environment      | Automated GitHub Actions CI execution.                                                                                                                                  |
| Artifact         | Automated tests, coverage reporting, linting, and code-quality checks.                                                                                                  |
| Response         | The CI pipeline executes the required quality checks and identifies failing tests, unacceptable coverage, or configured quality violations before the change is merged. |
| Response Measure | Domain-code branch coverage must be at least 70%. Required CI checks must pass before merge under the team's agreed review process.                                     |

**Architectural implications:**

- Organise code for testability.
- Use unit and integration tests.
- Maintain a consistent testing structure.
- Configure automated coverage reporting.
- Integrate linting and formatting checks.
- Use CI quality gates.
- Keep testable business logic separate from framework-specific request handling.

**Verification:**

Submit a test change that causes a controlled failure and confirm that CI reports the failure. Inspect the branch coverage report to verify the 70% threshold.

### QA-MAINT-03: Health Monitoring and Diagnosis

**Related requirement:** NFR-05

| Scenario Element | Description                                                                                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Source           | Monitoring service or system operator.                                                                                                                                                           |
| Stimulus         | A monitoring check requests the application's health status, or an application error occurs.                                                                                                     |
| Environment      | Running staging or production environment.                                                                                                                                                       |
| Artifact         | FastAPI health endpoint, application logging, and critical dependency checks.                                                                                                                    |
| Response         | The application exposes its health status and records relevant operational errors in structured logs without exposing sensitive information.                                                     |
| Response Measure | `/health` returns HTTP 200 when the application is healthy. Application errors are recorded in structured logs, and logs do not expose passwords, tokens, or unnecessary personal information. |

**Architectural implications:**

- Provide a health endpoint.
- Use structured application logging.
- Separate liveness and readiness checks where appropriate.
- Avoid logging sensitive information.
- Monitor critical application dependencies.
- Document health-check interpretation and operational response.

**Verification:**

Test the health endpoint under healthy and dependency-failure conditions. Inspect structured logs for required information and sensitive-data leakage.

---

## 8. Scalability Scenarios

Scalability concerns the system's ability to handle increased demand without unacceptable performance degradation.

The primary requirement is NFR-03.

### QA-SCALE-01: Peak Concurrent Application Period

**Related requirement:** NFR-03

| Scenario Element | Description                                                                                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Students, Company Representatives, and other portal users.                                                                                                                 |
| Stimulus         | A large number of users access the portal simultaneously during a major internship opportunity publication or application period.                                          |
| Environment      | Peak-load test with up to 500 concurrent virtual users using representative application data.                                                                              |
| Artifact         | React frontend, FastAPI API, PostgreSQL database, and supporting infrastructure.                                                                                           |
| Response         | The system continues processing valid requests without crashing or unacceptable resource exhaustion.                                                                       |
| Response Measure | The system must support a test load of up to 500 concurrent virtual users while application-server CPU utilisation remains below 70% during the defined steady-state test. |

**Architectural implications:**

- Keep the API application stateless where practical.
- Use appropriate database connection management.
- Optimise database queries and indexes.
- Use pagination for large datasets.
- Apply caching where justified.
- Avoid unnecessary synchronous operations.
- Use background processing for suitable long-running tasks.
- Monitor CPU, memory, database connections, and request errors.
- Evaluate horizontal scaling where deployment infrastructure supports it.

**Verification:**

Use k6 to ramp up to 500 virtual users. Record CPU, memory, p95 response time, error rate, and database performance.

**Important distinction:**

NFR-01 defines response-time targets under up to 100 concurrent virtual users. NFR-03 defines capacity and CPU targets at up to 500 concurrent virtual users. The team must not assume that the 100-user response-time targets are automatically guaranteed at 500 users.

### QA-SCALE-02: Document Upload Capacity

**Related requirement:** NFR-03 and FR-DOC-002

| Scenario Element | Description                                                                                                                                                                                                           |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student or Company Representative.                                                                                                                                                                                    |
| Stimulus         | The user uploads a permitted document, such as a CV, with a file size approaching the defined maximum.                                                                                                                |
| Environment      | Normal operation with concurrent portal usage.                                                                                                                                                                        |
| Artifact         | Document Management Component, API upload handling, and document storage.                                                                                                                                             |
| Response         | The system validates the file, processes the upload, stores the document, and associates it with the correct authorised record.                                                                                       |
| Response Measure | Proposed requirement target: files up to 5 MB per upload must be accepted when their file type and access rules are valid. Files exceeding the approved size limit must be rejected with a clear validation response. |

**Architectural implications:**

- Configure upload-size limits.
- Validate file types and content where appropriate.
- Avoid storing large file contents directly as database blobs.
- Store document metadata in PostgreSQL.
- Use a document-storage abstraction.
- Enforce access controls for upload and retrieval.
- Handle storage failures safely.

**Verification:**

Test uploads at the approved maximum size, below the maximum, and above the maximum. Confirm correct validation, storage, record association, and access control.

**Note:** The 5 MB limit is listed as a proposed target in NFR-03 and remains subject to policy confirmation.

---

## 9. Summary of Scenario Acceptance Targets

The following table consolidates the measurable response criteria.

| ID          | Quality Attribute | Acceptance Target                                                                                              | Source                     |
| ----------- | ----------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------- |
| QA-PERF-01  | Performance       | p95 ≤ 500 ms for standard read endpoints under up to 100 concurrent virtual users                             | NFR-01                     |
| QA-PERF-02  | Performance       | p95 ≤ 1,000 ms for complex report/dashboard queries under up to 100 concurrent virtual users                  | NFR-01                     |
| QA-REL-01   | Availability      | ≥ 99.5% monthly availability during 08:00–18:00 GMT, Monday–Friday                                          | NFR-02                     |
| QA-REL-02   | Recoverability    | Daily backups; RPO ≤ 24 hours; RTO ≤ 2 hours                                                                 | NFR-04                     |
| QA-REL-03   | Reliability       | Task failures observable; configured retries applied; no duplicate business effects                            | Proposed scenario criteria |
| QA-SEC-01   | Security          | All defined role/resource permission tests return expected allow/deny results; no unauthorised data disclosure | NFR-06                     |
| QA-SEC-02   | Security          | No plaintext password storage or prohibited secret exposure                                                    | NFR-06                     |
| QA-SEC-03   | Security          | All unauthorised document-access tests are denied                                                              | NFR-06 / FR-DOC-003        |
| QA-USA-01   | Usability         | ≥ 90% proposed core-task completion without assistance                                                        | Proposed target            |
| QA-USA-02   | Usability         | Critical workflows keyboard-operable; review against WCAG 2.2 AA                                               | Proposed target            |
| QA-MAINT-01 | Maintainability   | Changes remain within responsible modules unless documented dependencies exist                                 | Proposed scenario criteria |
| QA-MAINT-02 | Maintainability   | Domain-code branch coverage ≥ 70%; required CI checks pass                                                    | NFR-05                     |
| QA-MAINT-03 | Maintainability   | Healthy `/health` returns HTTP 200; structured logs exclude sensitive information                            | NFR-05                     |
| QA-SCALE-01 | Scalability       | Up to 500 concurrent virtual users; CPU below 70% during steady-state test                                     | NFR-03                     |
| QA-SCALE-02 | Scalability       | Uploads up to 5 MB accepted when permitted; oversized files rejected                                           | NFR-03                     |

---

## 10. Architectural Implications Across the System

The scenarios produce the following architectural considerations.

| Architectural Area    | Required Considerations                                                                 | Related Scenarios                 |
| --------------------- | --------------------------------------------------------------------------------------- | --------------------------------- |
| API design            | Efficient endpoints, request validation, pagination, consistent error handling          | QA-PERF-01, QA-PERF-02            |
| Database              | Indexing, query optimisation, transactions, connection management, backup procedures    | QA-PERF-01, QA-PERF-02, QA-REL-02 |
| Authentication        | Secure password hashing and authentication handling                                     | QA-SEC-02                         |
| Authorisation         | Server-side role and resource ownership enforcement                                     | QA-SEC-01, QA-SEC-03              |
| Frontend              | Clear navigation, form feedback, keyboard accessibility, understandable status displays | QA-USA-01, QA-USA-02              |
| Modular monolith      | Clear component responsibilities, low coupling, testable module boundaries              | QA-MAINT-01                       |
| CI/CD                 | Automated tests, coverage gates, linting, and quality checks                            | QA-MAINT-02                       |
| Monitoring            | Health endpoints, structured logs, service monitoring                                   | QA-REL-01, QA-MAINT-03            |
| Background processing | Separate worker, retry handling, task monitoring, idempotency                           | QA-REL-03                         |
| Document storage      | File validation, protected storage, metadata separation                                 | QA-SEC-03, QA-SCALE-02            |
| Deployment            | Resource monitoring and deployment capacity evaluation                                  | QA-REL-01, QA-SCALE-01            |

---

## 11. Consistency with Non-Functional Requirements

The scenarios have been mapped to the six NFRs in the requirements document.

| NFR    | Requirement Area                           | Related Scenarios                     | Consistency                                                                                     |
| ------ | ------------------------------------------ | ------------------------------------- | ----------------------------------------------------------------------------------------------- |
| NFR-01 | Performance efficiency — response time    | QA-PERF-01, QA-PERF-02                | Retains the existing 500 ms and 1,000 ms p95 targets and 100-user test condition.               |
| NFR-02 | Reliability — availability                | QA-REL-01                             | Retains the 99.5% monthly availability target and operating window.                             |
| NFR-03 | Performance efficiency — capacity         | QA-SCALE-01, QA-SCALE-02              | Retains the 500-user, 70% CPU, and proposed 5 MB upload targets.                                |
| NFR-04 | Reliability — backup and recovery         | QA-REL-02                             | Retains daily backups, RPO ≤ 24 hours, and RTO ≤ 2 hours.                                     |
| NFR-05 | Maintainability and operational monitoring | QA-MAINT-01, QA-MAINT-02, QA-MAINT-03 | Retains the health endpoint, structured logging, and 70% branch-coverage target.                |
| NFR-06 | Security                                   | QA-SEC-01, QA-SEC-02, QA-SEC-03       | Retains role-based access, HTTP 401/403, adaptive password hashing, and secure document access. |

### 11.1 Additional Proposed Quality Targets

The current requirements document does not provide numerical acceptance targets for every quality attribute.

The following additions are therefore proposed for team review:

- Core-task completion target of at least 90%.
- Keyboard operability for critical workflows.
- Review against WCAG 2.2 Level AA.
- Explicit task failure visibility and retry behaviour.
- Permission-matrix test coverage.
- Defined module-change and testability expectations.

These additions should be incorporated into the requirements document only after team and stakeholder agreement.

---

## 12. Risks and Open Questions

The scenarios identify the following matters requiring further clarification.

| ID     | Open Question / Risk                                                                           | Required Action                                                      |
| ------ | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| QA-R01 | Can the selected hosting environment support 500 concurrent users while keeping CPU below 70%? | Validate using deployment capacity estimates and load tests.         |
| QA-R02 | Is 99.5% availability achievable with the selected hosting and deployment arrangement?         | Confirm hosting capabilities, monitoring, and recovery arrangements. |
| QA-R03 | Is the 5 MB document upload limit an approved policy?                                          | Confirm with stakeholders.                                           |
| QA-R04 | What is the expected maximum time for notification delivery?                                   | Define a notification service expectation.                           |
| QA-R05 | What retry limits and recovery rules should apply to Celery tasks?                             | Agree and document task-processing policies.                         |
| QA-R06 | Which accessibility requirements will be included in the formal acceptance criteria?           | Review WCAG 2.2 and validate with representative users.              |
| QA-R07 | Which usability tasks should be included in user testing?                                      | Define role-specific test tasks.                                     |
| QA-R08 | What is the expected report-generation workload?                                               | Identify report types, data volumes, and processing expectations.    |
| QA-R09 | What backup retention period and backup storage arrangements are required?                     | Confirm operational and privacy requirements.                        |
| QA-R10 | Which logging and monitoring tools will be used in staging and production?                     | Agree on monitoring and operational tooling.                         |

---

## 13. Verification Strategy

The quality scenarios should be verified through a combination of automated and manual evaluation.

| Verification Method          | Purpose                                                     | Relevant Scenarios                  |
| ---------------------------- | ----------------------------------------------------------- | ----------------------------------- |
| k6 load testing              | Measure response times, throughput, and capacity            | QA-PERF-01, QA-PERF-02, QA-SCALE-01 |
| Database restoration drill   | Verify backup integrity and recovery objectives             | QA-REL-02                           |
| Availability monitoring      | Measure service availability during core hours              | QA-REL-01                           |
| Failure simulation           | Verify background task recovery behaviour                   | QA-REL-03                           |
| Role-based integration tests | Verify access permissions and resource ownership            | QA-SEC-01                           |
| Security scanning            | Detect dependency, code, and secret-related security issues | QA-SEC-02                           |
| Document access tests        | Verify upload and retrieval restrictions                    | QA-SEC-03, QA-SCALE-02              |
| Usability testing            | Measure task completion and identify interaction problems   | QA-USA-01                           |
| Accessibility testing        | Evaluate keyboard operation and WCAG criteria               | QA-USA-02                           |
| Code coverage and CI checks  | Verify testability and regression protection                | QA-MAINT-01, QA-MAINT-02            |
| Health and log inspection    | Verify monitoring and error visibility                      | QA-MAINT-03                         |

Verification results should be recorded as evidence rather than assumed from architectural design alone.

---

## 14. References

### Project Sources

1. `docs/requirements.md` — Version 2.0, revised draft, particularly Section 6: Non-Functional Requirements.
2. `docs/architecture/c4-level-2.md` — Container Architecture.
3. `docs/architecture/c4-level-3.md` — Component Architecture.
4. `docs/adr/ADR-001-modular-monolith-architecture.md`.
5. `docs/adr/ADR-002-fastapi-python-backend.md`.
6. `docs/adr/ADR-003-celery-redis-background-processing.md`.

### External Research Sources

1. Carnegie Mellon University Software Engineering Institute — Quality Attribute Scenarios and architecture analysis.<https://www.sei.cmu.edu/>
2. Google Site Reliability Engineering — Availability Table.<https://sre.google/sre-book/availability-table/>
3. OWASP Cheat Sheet Series — Authorization Testing Automation.<https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Testing_Automation_Cheat_Sheet.html>
4. OWASP Cheat Sheet Series — Authorization.<https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html>
5. World Wide Web Consortium — Web Content Accessibility Guidelines (WCAG) 2.2.<https://www.w3.org/TR/wcag/>
6. Google Site Reliability Engineering — Error Budget Policy for Service Reliability.
   <https://sre.google/workbook/error-budget-policy/>

---

## 15. Conclusion

This document identifies six important quality attributes for the Internship and Industrial Attachment Management Portal and translates them into measurable architecture scenarios.

The scenarios preserve the existing non-functional requirement targets and introduce additional proposed criteria where the current requirements document does not define measurable expectations.

The scenarios provide a basis for evaluating architecture decisions, guiding implementation, planning testing activities, and assessing whether the deployed portal satisfies its expected quality characteristics.

The document remains subject to team review and validation, particularly for proposed usability targets, deployment capacity, accessibility expectations, and background-task recovery policies.

---

## 16. Review and Acceptance Checklist

- [ ] Performance efficiency scenarios are defined and measurable.
- [ ] Reliability and availability scenarios are defined.
- [ ] Backup and recovery targets are included.
- [ ] Security scenarios reflect the four confirmed user roles.
- [ ] Resource ownership and document access restrictions are addressed.
- [ ] Usability scenarios cover core workflow completion.
- [ ] Accessibility is considered.
- [ ] Maintainability scenarios address modularity, testing, and monitoring.
- [ ] Scalability scenarios address 500 concurrent users and document uploads.
- [ ] Each scenario contains source, stimulus, environment, artifact, response, and response measure.
- [ ] Architectural implications are documented.
- [ ] Existing NFR targets have not been silently changed.
- [ ] Additional proposed targets are clearly identified.
- [ ] Scenarios are reviewed by the team.
- [ ] The document is committed to `docs/architecture/quality-attribute-scenarios.md`.

<!-- markdownlint-disable MD025 -->
# Additional Quality Attribute Scenarios
<!-- markdownlint-enable MD025 -->

| Document Information | Details                                                                                                           |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Issue                | #26 — M2-05: Identify and Develop Quality-Attribute Scenarios                                                    |
| Milestone            | M2 — Architecture                                                                                                |
| Version              | 1.0                                                                                                               |
| Status               | Draft — Pending Team Review                                                                                      |
| Date                 | 28 November 2026                                                                                                  |
| Related Documents    | `docs/requirements.md`, `docs/architecture/c4-level-2.md`, `docs/architecture/c4-level-3.md`, `docs/adr/` |

---

## 1. Introduction

### 1.1 Purpose

This document identifies the most important quality attributes of the Internship and Industrial Attachment Management Portal and translates them into measurable architecture scenarios.

Quality attributes describe how well a system performs its required functions under particular conditions. They influence architectural decisions involving performance, reliability, security, usability, maintainability, and scalability.

The purpose of this document is to establish realistic situations that could challenge the portal and define how the system should respond.

Each scenario specifies:

1. **Source:** The person, system, or event that generates the stimulus.
2. **Stimulus:** The event or condition that challenges the system.
3. **Environment:** The conditions under which the stimulus occurs.
4. **Artifact:** The system component or area affected.
5. **Response:** The expected system behaviour.
6. **Response Measure:** The measurable criteria used to evaluate the response.

The scenarios will guide architectural design, implementation, testing, and quality evaluation.

### 1.2 Scope

The scenarios cover the following quality attributes:

- Performance efficiency.
- Reliability and availability.
- Security.
- Usability.
- Maintainability.
- Scalability.

They are based primarily on the six non-functional requirements in `docs/requirements.md`.

Where an additional measurable target is proposed because the requirements document does not define one, it is explicitly labelled as a proposed target requiring team validation.

### 1.3 Architectural Context

The portal uses the following agreed technology direction:

| Layer                    | Technology                            |
| ------------------------ | ------------------------------------- |
| Frontend                 | React, Vite, TypeScript, Tailwind CSS |
| Backend                  | FastAPI, Python 3.11+                 |
| Primary database         | PostgreSQL                            |
| Background processing    | Celery                                |
| Message broker and cache | Redis                                 |
| Containerisation         | Docker and Docker Compose             |
| CI/CD                    | GitHub Actions                        |

The backend follows a modular monolith architecture. Its functional components include authentication, user management, company registration, opportunities, applications, interviews, placements, logbooks, reporting, documents, and notifications.

The architecture uses PostgreSQL as the authoritative business-data store. Redis supports background-job brokering and caching where appropriate.

---

## 2. Quality Attribute Prioritisation

The following attributes have been selected based on the portal's business workflows, operational requirements, security boundaries, and expected usage.

| Quality Attribute            | Priority | Reason                                                                                                                         |
| ---------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Security                     | Critical | The portal handles personal, academic, company, application, and placement information.                                        |
| Reliability and Availability | Critical | Users must be able to access important workflows during university operating hours, and persisted records must be recoverable. |
| Performance Efficiency       | High     | Students and company representatives need responsive access to opportunities, applications, and reports.                       |
| Scalability                  | High     | The portal must support increased usage during peak internship application periods.                                            |
| Maintainability              | High     | The team must be able to modify, test, and extend the application without introducing unnecessary regressions.                 |
| Usability                    | High     | Students and university/company users must be able to complete workflows accurately and understand their current status.       |

Priorities are qualitative design priorities, not measured system results.

---

## 3. Performance Efficiency Scenarios

Performance efficiency concerns the response time and resource utilisation of the system when processing requests.

The main performance requirements are defined in NFR-01 and NFR-03.

### QA-PERF-01: Opportunity Catalogue Response Time

**Related requirement:** NFR-01

| Scenario Element | Description                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Source           | Student                                                                                                                  |
| Stimulus         | The student searches or browses published internship opportunities.                                                      |
| Environment      | Normal operating conditions with up to 100 concurrent virtual users and representative opportunity records.              |
| Artifact         | React frontend, FastAPI API, opportunity module, and PostgreSQL database.                                                |
| Response         | The system retrieves matching published opportunities and returns the results without unnecessary delay.                 |
| Response Measure | The 95th percentile (p95) response time for standard read endpoints must be ≤ 500 ms under the defined test conditions. |

**Architectural implications:**

- Implement database indexes for frequently queried opportunity fields.
- Use pagination for opportunity catalogue results.
- Avoid retrieving unnecessary fields.
- Optimise database queries.
- Use caching where it provides measurable benefit.
- Keep request-processing logic efficient.
- Measure response-time percentiles during load testing.

**Verification:**

Use k6 to simulate up to 100 concurrent virtual users. Record p50, p95, p99 response times and error rates.

### QA-PERF-02: Complex Report and Dashboard Queries

**Related requirement:** NFR-01

| Scenario Element | Description                                                                                                       |
| ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| Source           | University Supervisor                                                                                             |
| Stimulus         | The supervisor requests a report or dashboard containing aggregated portal information.                           |
| Environment      | Normal operating conditions with representative historical records and up to 100 concurrent virtual users.        |
| Artifact         | Reporting component, API application, and PostgreSQL database.                                                    |
| Response         | The system retrieves and processes the required information and returns the report or dashboard results.          |
| Response Measure | The p95 response time for complex report/dashboard queries must be ≤ 1,000 ms under the defined test conditions. |

**Architectural implications:**

- Optimise aggregation queries.
- Use appropriate database indexes.
- Avoid unnecessary repeated database queries.
- Retrieve only the information needed for the requested report.
- Consider asynchronous report generation when a report is too expensive to produce within a normal request.
- Use pagination or filtering for large result sets.

**Verification:**

Execute representative dashboard and reporting queries under the defined 100-user load test. Measure p95 response time and database resource utilisation.

---

## 4. Reliability and Availability Scenarios

Reliability concerns the ability of the system to operate correctly and recover from failures.

Availability concerns whether the system remains accessible when users need it.

The main requirements are NFR-02 and NFR-04.

### QA-REL-01: Portal Availability During University Operating Hours

**Related requirement:** NFR-02

| Scenario Element | Description                                                                                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student, Company Representative, University Supervisor, or University Administrator                                                                                             |
| Stimulus         | A user attempts to access a portal function during university operating hours.                                                                                                  |
| Environment      | Normal production or staging operation during 08:00–18:00 GMT, Monday–Friday.                                                                                                 |
| Artifact         | Web application, API application, database connectivity, and supporting infrastructure.                                                                                         |
| Response         | The portal remains accessible and responds to valid requests. Service failures are detected and recorded.                                                                       |
| Response Measure | Monthly availability must be at least 99.5% during the defined operating hours, excluding separately documented planned maintenance according to the agreed measurement policy. |

**Architectural implications:**

- Expose a health endpoint.
- Monitor service availability.
- Separate health monitoring from normal business operations.
- Use controlled application error handling.
- Configure appropriate service restart and recovery behaviour.
- Monitor database connectivity and other critical dependencies.
- Document deployment and recovery procedures.
- Avoid unnecessary single points of failure where deployment capacity permits.

**Verification:**

Monitor `/health` at five-minute intervals and calculate monthly availability during the defined operating window.

The 99.5% target is a proposed service objective, not a guarantee provided by the hosting provider.

### QA-REL-02: Database Backup and Recovery

**Related requirement:** NFR-04

| Scenario Element | Description                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------------- |
| Source           | Database failure, infrastructure failure, or authorised recovery administrator.                           |
| Stimulus         | The primary database becomes unavailable or persisted data must be restored after a failure.              |
| Environment      | The deployed system experiences a failure requiring database restoration.                                 |
| Artifact         | PostgreSQL database, backup storage, and recovery procedures.                                             |
| Response         | The system restores the latest valid protected backup and resumes normal operation after recovery checks. |
| Response Measure | Database backups must occur at least every 24 hours; RPO must be ≤ 24 hours; RTO must be ≤ 2 hours.     |

**Architectural implications:**

- Configure automated database backups.
- Store backups separately from the primary database.
- Restrict access to backup files.
- Document database restoration procedures.
- Verify backup integrity.
- Conduct restoration drills in a non-production environment.
- Monitor backup completion and failures.

**Verification:**

Perform a database restoration drill. Record the backup timestamp, restored data point, recovery start time, recovery completion time, and validation results.

The restoration test must demonstrate compliance with the proposed RPO and RTO targets.

### QA-REL-03: Background Task Failure

**Related architecture:** ADR-003 — Celery and Redis

| Scenario Element | Description                                                                                                                                                                      |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Celery worker or Redis broker failure.                                                                                                                                           |
| Stimulus         | A notification or report-generation task cannot be processed because the worker or broker becomes temporarily unavailable.                                                       |
| Environment      | The API application is running, but background-processing infrastructure is experiencing a failure.                                                                              |
| Artifact         | Notification component, Background Job Adapter, Redis broker, and Celery worker.                                                                                                 |
| Response         | The application records the task-dispatch or processing failure, applies the configured recovery/retry strategy, and avoids silently treating an uncompleted task as successful. |
| Response Measure | Failed tasks must be observable through logs or task monitoring; configured retries must be applied; repeated execution must not create duplicate business effects.              |

**Architectural implications:**

- Separate background task execution from API request processing.
- Configure task retry policies.
- Monitor worker availability and queue health.
- Design retryable tasks to be idempotent.
- Keep authoritative business records in PostgreSQL.
- Record task failures and outcomes.
- Define a recovery procedure for tasks that cannot be completed.

**Verification:**

Simulate worker unavailability and a recoverable task failure. Confirm that the failure is observable and that recovery does not produce duplicate business records or notifications.

**Note:** A numerical task-completion time and retry limit have not been specified in the requirements. These should be agreed upon after the team defines the notification and reporting service expectations.

---

## 5. Security Scenarios

Security protects the confidentiality, integrity, authenticity, and accountability of system information.

The main requirement is NFR-06.

### QA-SEC-01: Unauthorised Access to Protected Records

**Related requirement:** NFR-06

| Scenario Element | Description                                                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An unauthenticated or authenticated user attempting an unauthorised action.                                                                                               |
| Stimulus         | The user attempts to access a protected resource or perform an operation outside their assigned role or ownership permissions.                                            |
| Environment      | Normal operation, including attempts to access another student's records, another company's applications, or restricted administrative functions.                         |
| Artifact         | Authentication component, authorisation component, API endpoints, and protected database records.                                                                         |
| Response         | The API rejects the request without disclosing protected information. Unauthenticated requests receive HTTP 401; authenticated users without permission receive HTTP 403. |
| Response Measure | All defined role-and-resource permission test cases must produce the expected allow/deny result. No unauthorised test case may retrieve or modify protected data.         |

**Architectural implications:**

- Enforce server-side authorisation.
- Apply role-based access control.
- Validate resource ownership.
- Deny access by default where permission is not established.
- Centralise reusable authorisation policies.
- Protect API endpoints and document retrieval operations.
- Maintain audit information for sensitive business decisions.
- Avoid relying on frontend restrictions as security controls.

**Important role boundaries:**

- Only the University Supervisor confirms or rejects company registrations.
- Only the Company Representative performs company-side application decisions, interview scheduling, interview outcome recording, and formal placement.
- The University Administrator has read-only access to submitted reports.
- Students must not access another student's private applications or logbook records.
- Company Representatives must not access another company's private records.

**Verification:**

Create automated integration tests covering the role-permission matrix and resource ownership checks. Test both allowed and forbidden operations.

### QA-SEC-02: Protection of Passwords and Authentication Information

**Related requirement:** NFR-06

| Scenario Element | Description                                                                                                                                                                 |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An unauthorised individual attempting to obtain authentication information, or a user submitting credentials.                                                               |
| Stimulus         | The system receives login credentials or stores authentication information.                                                                                                 |
| Environment      | Normal account registration, authentication, database storage, and application logging.                                                                                     |
| Artifact         | Authentication component, database, configuration, and logging infrastructure.                                                                                              |
| Response         | Passwords are processed using an approved adaptive password-hashing algorithm. Authentication secrets are not exposed through responses, logs, or unauthorised data access. |
| Response Measure | Stored passwords must not be plaintext; the configured password-hashing algorithm must be verified; automated security checks must detect prohibited secret exposure.       |

**Architectural implications:**

- Use an approved adaptive hashing algorithm such as Argon2 or bcrypt.
- Never store plaintext passwords.
- Keep secrets outside source control.
- Restrict access to authentication data.
- Avoid logging credentials, tokens, or passwords.
- Use secure transport for authentication requests.
- Apply secure session or token handling.

**Verification:**

Inspect authentication storage and application logs. Run automated secret scanning and relevant security tests.

### QA-SEC-03: Secure Document Access

**Related requirements:** NFR-06 and FR-DOC-003

| Scenario Element | Description                                                                                                                                                      |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An authenticated user attempting to access an uploaded document.                                                                                                 |
| Stimulus         | The user requests a document associated with a record they are not authorised to access.                                                                         |
| Environment      | Normal portal operation with multiple students and company records.                                                                                              |
| Artifact         | Document Management Component, Storage Adapter, authorisation component, and document storage.                                                                   |
| Response         | The system verifies the user's permissions before returning the file or generating access to it. Unauthorised requests are denied without exposing the document. |
| Response Measure | All unauthorised document-access test cases must be denied, and no protected file contents or unrestricted storage references may be disclosed.                  |

**Architectural implications:**

- Store document metadata separately from file contents.
- Validate document ownership and permissions before retrieval.
- Avoid public document-storage access.
- Validate permitted file types and file sizes.
- Use controlled download mechanisms.
- Protect storage credentials.
- Keep sensitive file information out of application logs.

**Verification:**

Test document upload and retrieval with authorised and unauthorised accounts. Confirm that unauthorised requests cannot retrieve file contents.

---

## 6. Usability Scenarios

Usability concerns how effectively and efficiently users can interact with the portal and complete their tasks.

The current six NFRs do not define numerical usability targets. Therefore, the following targets are proposed for team review rather than treated as existing approved requirements.

### QA-USA-01: Successful Completion of Core User Workflows

**Related requirements:** Functional requirements and user stories across the portal.

| Scenario Element | Description                                                                                                                                                                        |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student, Company Representative, University Supervisor, or University Administrator.                                                                                               |
| Stimulus         | The user attempts to complete a core workflow using the portal interface.                                                                                                          |
| Environment      | Usability testing with representative users using the supported browser environment.                                                                                               |
| Artifact         | React frontend, navigation, forms, dashboards, and workflow status displays.                                                                                                       |
| Response         | The interface presents clear actions, understandable feedback, validation messages, and visible workflow statuses that allow the user to complete the intended task.               |
| Response Measure | Proposed target: at least 90% of representative test participants complete their assigned core tasks without assistance. Critical workflow errors should be recorded and reviewed. |

**Architectural implications:**

- Provide role-specific dashboards.
- Use consistent navigation and terminology.
- Provide clear form labels and validation feedback.
- Show application, interview, and placement statuses separately.
- Confirm important actions before irreversible operations.
- Provide clear error messages and recovery guidance.
- Avoid exposing actions that are irrelevant to the user's role.

**Verification:**

Conduct usability testing with representative users from the four roles. Record task completion, errors, assistance required, and user feedback.

### QA-USA-02: Accessible Navigation and Form Interaction

**Related quality consideration:** Web accessibility and inclusive usability.

| Scenario Element | Description                                                                                                                                              |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A user navigating with a keyboard or assistive technology.                                                                                               |
| Stimulus         | The user attempts to navigate the portal, complete forms, and operate interactive controls without relying solely on a mouse.                            |
| Environment      | Supported browsers with keyboard-only navigation and relevant assistive technologies.                                                                    |
| Artifact         | Frontend components, form controls, navigation, labels, focus management, and error messages.                                                            |
| Response         | The interface exposes meaningful labels, logical focus order, keyboard-operable controls, and understandable validation feedback.                        |
| Response Measure | Proposed target: all critical workflows are keyboard-operable, and the team conducts an accessibility review against WCAG 2.2 Level AA success criteria. |

**Architectural implications:**

- Use semantic HTML elements.
- Provide accessible labels for controls.
- Maintain visible keyboard focus.
- Ensure forms expose validation errors clearly.
- Provide meaningful text alternatives where required.
- Avoid controls that depend exclusively on mouse interaction.
- Test important workflows using keyboard navigation and assistive technologies.

**Verification:**

Perform a manual keyboard-accessibility review and automated accessibility checks. Evaluate applicable WCAG 2.2 Level AA criteria.

**Note:** This is a proposed accessibility target. It is not an existing numerical usability NFR in the requirements document.

---

## 7. Maintainability Scenarios

Maintainability concerns how easily developers can understand, modify, test, and extend the application.

The primary requirement is NFR-05.

### QA-MAINT-01: Modification of an Existing Functional Module

**Related requirement:** NFR-05
**Related architecture:** ADR-001 and M2-03

| Scenario Element | Description                                                                                                                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A developer assigned to modify an existing portal feature.                                                                                                                                    |
| Stimulus         | A change is requested in one functional area, such as opportunity management or application processing.                                                                                       |
| Environment      | Normal development using the modular monolith architecture and the team's GitHub pull-request workflow.                                                                                       |
| Artifact         | Relevant application module, shared interfaces, automated tests, and CI pipeline.                                                                                                             |
| Response         | The developer can identify the responsible module, implement the change, run relevant tests, and submit the change without unnecessary modifications to unrelated modules.                    |
| Response Measure | Proposed target: a change confined to one functional module should not require changes to unrelated modules unless a documented dependency exists. All relevant tests must pass before merge. |

**Architectural implications:**

- Maintain clear module boundaries.
- Separate API routes, business logic, and persistence.
- Avoid circular dependencies.
- Use consistent naming and coding standards.
- Maintain reusable interfaces.
- Document significant architectural changes.
- Require code review for integration into `develop`.

**Verification:**

Review a sample feature change and inspect its pull request, modified files, module dependencies, and automated test results.

### QA-MAINT-02: Detection of Code Regressions

**Related requirement:** NFR-05

| Scenario Element | Description                                                                                                                                                             |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A developer submitting a code change.                                                                                                                                   |
| Stimulus         | A pull request introduces a modification that may affect existing behaviour.                                                                                            |
| Environment      | Automated GitHub Actions CI execution.                                                                                                                                  |
| Artifact         | Automated tests, coverage reporting, linting, and code-quality checks.                                                                                                  |
| Response         | The CI pipeline executes the required quality checks and identifies failing tests, unacceptable coverage, or configured quality violations before the change is merged. |
| Response Measure | Domain-code branch coverage must be at least 70%. Required CI checks must pass before merge under the team's agreed review process.                                     |

**Architectural implications:**

- Organise code for testability.
- Use unit and integration tests.
- Maintain a consistent testing structure.
- Configure automated coverage reporting.
- Integrate linting and formatting checks.
- Use CI quality gates.
- Keep testable business logic separate from framework-specific request handling.

**Verification:**

Submit a test change that causes a controlled failure and confirm that CI reports the failure. Inspect the branch coverage report to verify the 70% threshold.

### QA-MAINT-03: Health Monitoring and Diagnosis

**Related requirement:** NFR-05

| Scenario Element | Description                                                                                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Source           | Monitoring service or system operator.                                                                                                                                                           |
| Stimulus         | A monitoring check requests the application's health status, or an application error occurs.                                                                                                     |
| Environment      | Running staging or production environment.                                                                                                                                                       |
| Artifact         | FastAPI health endpoint, application logging, and critical dependency checks.                                                                                                                    |
| Response         | The application exposes its health status and records relevant operational errors in structured logs without exposing sensitive information.                                                     |
| Response Measure | `/health` returns HTTP 200 when the application is healthy. Application errors are recorded in structured logs, and logs do not expose passwords, tokens, or unnecessary personal information. |

**Architectural implications:**

- Provide a health endpoint.
- Use structured application logging.
- Separate liveness and readiness checks where appropriate.
- Avoid logging sensitive information.
- Monitor critical application dependencies.
- Document health-check interpretation and operational response.

**Verification:**

Test the health endpoint under healthy and dependency-failure conditions. Inspect structured logs for required information and sensitive-data leakage.

---

## 8. Scalability Scenarios

Scalability concerns the system's ability to handle increased demand without unacceptable performance degradation.

The primary requirement is NFR-03.

### QA-SCALE-01: Peak Concurrent Application Period

**Related requirement:** NFR-03

| Scenario Element | Description                                                                                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Students, Company Representatives, and other portal users.                                                                                                                 |
| Stimulus         | A large number of users access the portal simultaneously during a major internship opportunity publication or application period.                                          |
| Environment      | Peak-load test with up to 500 concurrent virtual users using representative application data.                                                                              |
| Artifact         | React frontend, FastAPI API, PostgreSQL database, and supporting infrastructure.                                                                                           |
| Response         | The system continues processing valid requests without crashing or unacceptable resource exhaustion.                                                                       |
| Response Measure | The system must support a test load of up to 500 concurrent virtual users while application-server CPU utilisation remains below 70% during the defined steady-state test. |

**Architectural implications:**

- Keep the API application stateless where practical.
- Use appropriate database connection management.
- Optimise database queries and indexes.
- Use pagination for large datasets.
- Apply caching where justified.
- Avoid unnecessary synchronous operations.
- Use background processing for suitable long-running tasks.
- Monitor CPU, memory, database connections, and request errors.
- Evaluate horizontal scaling where deployment infrastructure supports it.

**Verification:**

Use k6 to ramp up to 500 virtual users. Record CPU, memory, p95 response time, error rate, and database performance.

**Important distinction:**

NFR-01 defines response-time targets under up to 100 concurrent virtual users. NFR-03 defines capacity and CPU targets at up to 500 concurrent virtual users. The team must not assume that the 100-user response-time targets are automatically guaranteed at 500 users.

### QA-SCALE-02: Document Upload Capacity

**Related requirement:** NFR-03 and FR-DOC-002

| Scenario Element | Description                                                                                                                                                                                                           |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student or Company Representative.                                                                                                                                                                                    |
| Stimulus         | The user uploads a permitted document, such as a CV, with a file size approaching the defined maximum.                                                                                                                |
| Environment      | Normal operation with concurrent portal usage.                                                                                                                                                                        |
| Artifact         | Document Management Component, API upload handling, and document storage.                                                                                                                                             |
| Response         | The system validates the file, processes the upload, stores the document, and associates it with the correct authorised record.                                                                                       |
| Response Measure | Proposed requirement target: files up to 5 MB per upload must be accepted when their file type and access rules are valid. Files exceeding the approved size limit must be rejected with a clear validation response. |

**Architectural implications:**

- Configure upload-size limits.
- Validate file types and content where appropriate.
- Avoid storing large file contents directly as database blobs.
- Store document metadata in PostgreSQL.
- Use a document-storage abstraction.
- Enforce access controls for upload and retrieval.
- Handle storage failures safely.

**Verification:**

Test uploads at the approved maximum size, below the maximum, and above the maximum. Confirm correct validation, storage, record association, and access control.

**Note:** The 5 MB limit is listed as a proposed target in NFR-03 and remains subject to policy confirmation.

---

## 9. Summary of Scenario Acceptance Targets

The following table consolidates the measurable response criteria.

| ID          | Quality Attribute | Acceptance Target                                                                                              | Source                     |
| ----------- | ----------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------- |
| QA-PERF-01  | Performance       | p95 ≤ 500 ms for standard read endpoints under up to 100 concurrent virtual users                             | NFR-01                     |
| QA-PERF-02  | Performance       | p95 ≤ 1,000 ms for complex report/dashboard queries under up to 100 concurrent virtual users                  | NFR-01                     |
| QA-REL-01   | Availability      | ≥ 99.5% monthly availability during 08:00–18:00 GMT, Monday–Friday                                          | NFR-02                     |
| QA-REL-02   | Recoverability    | Daily backups; RPO ≤ 24 hours; RTO ≤ 2 hours                                                                 | NFR-04                     |
| QA-REL-03   | Reliability       | Task failures observable; configured retries applied; no duplicate business effects                            | Proposed scenario criteria |
| QA-SEC-01   | Security          | All defined role/resource permission tests return expected allow/deny results; no unauthorised data disclosure | NFR-06                     |
| QA-SEC-02   | Security          | No plaintext password storage or prohibited secret exposure                                                    | NFR-06                     |
| QA-SEC-03   | Security          | All unauthorised document-access tests are denied                                                              | NFR-06 / FR-DOC-003        |
| QA-USA-01   | Usability         | ≥ 90% proposed core-task completion without assistance                                                        | Proposed target            |
| QA-USA-02   | Usability         | Critical workflows keyboard-operable; review against WCAG 2.2 AA                                               | Proposed target            |
| QA-MAINT-01 | Maintainability   | Changes remain within responsible modules unless documented dependencies exist                                 | Proposed scenario criteria |
| QA-MAINT-02 | Maintainability   | Domain-code branch coverage ≥ 70%; required CI checks pass                                                    | NFR-05                     |
| QA-MAINT-03 | Maintainability   | Healthy `/health` returns HTTP 200; structured logs exclude sensitive information                            | NFR-05                     |
| QA-SCALE-01 | Scalability       | Up to 500 concurrent virtual users; CPU below 70% during steady-state test                                     | NFR-03                     |
| QA-SCALE-02 | Scalability       | Uploads up to 5 MB accepted when permitted; oversized files rejected                                           | NFR-03                     |

---

## 10. Architectural Implications Across the System

The scenarios produce the following architectural considerations.

| Architectural Area    | Required Considerations                                                                 | Related Scenarios                 |
| --------------------- | --------------------------------------------------------------------------------------- | --------------------------------- |
| API design            | Efficient endpoints, request validation, pagination, consistent error handling          | QA-PERF-01, QA-PERF-02            |
| Database              | Indexing, query optimisation, transactions, connection management, backup procedures    | QA-PERF-01, QA-PERF-02, QA-REL-02 |
| Authentication        | Secure password hashing and authentication handling                                     | QA-SEC-02                         |
| Authorisation         | Server-side role and resource ownership enforcement                                     | QA-SEC-01, QA-SEC-03              |
| Frontend              | Clear navigation, form feedback, keyboard accessibility, understandable status displays | QA-USA-01, QA-USA-02              |
| Modular monolith      | Clear component responsibilities, low coupling, testable module boundaries              | QA-MAINT-01                       |
| CI/CD                 | Automated tests, coverage gates, linting, and quality checks                            | QA-MAINT-02                       |
| Monitoring            | Health endpoints, structured logs, service monitoring                                   | QA-REL-01, QA-MAINT-03            |
| Background processing | Separate worker, retry handling, task monitoring, idempotency                           | QA-REL-03                         |
| Document storage      | File validation, protected storage, metadata separation                                 | QA-SEC-03, QA-SCALE-02            |
| Deployment            | Resource monitoring and deployment capacity evaluation                                  | QA-REL-01, QA-SCALE-01            |

---

## 11. Consistency with Non-Functional Requirements

The scenarios have been mapped to the six NFRs in the requirements document.

| NFR    | Requirement Area                           | Related Scenarios                     | Consistency                                                                                     |
| ------ | ------------------------------------------ | ------------------------------------- | ----------------------------------------------------------------------------------------------- |
| NFR-01 | Performance efficiency — response time    | QA-PERF-01, QA-PERF-02                | Retains the existing 500 ms and 1,000 ms p95 targets and 100-user test condition.               |
| NFR-02 | Reliability — availability                | QA-REL-01                             | Retains the 99.5% monthly availability target and operating window.                             |
| NFR-03 | Performance efficiency — capacity         | QA-SCALE-01, QA-SCALE-02              | Retains the 500-user, 70% CPU, and proposed 5 MB upload targets.                                |
| NFR-04 | Reliability — backup and recovery         | QA-REL-02                             | Retains daily backups, RPO ≤ 24 hours, and RTO ≤ 2 hours.                                     |
| NFR-05 | Maintainability and operational monitoring | QA-MAINT-01, QA-MAINT-02, QA-MAINT-03 | Retains the health endpoint, structured logging, and 70% branch-coverage target.                |
| NFR-06 | Security                                   | QA-SEC-01, QA-SEC-02, QA-SEC-03       | Retains role-based access, HTTP 401/403, adaptive password hashing, and secure document access. |

### 11.1 Additional Proposed Quality Targets

The current requirements document does not provide numerical acceptance targets for every quality attribute.

The following additions are therefore proposed for team review:

- Core-task completion target of at least 90%.
- Keyboard operability for critical workflows.
- Review against WCAG 2.2 Level AA.
- Explicit task failure visibility and retry behaviour.
- Permission-matrix test coverage.
- Defined module-change and testability expectations.

These additions should be incorporated into the requirements document only after team and stakeholder agreement.

---

## 12. Risks and Open Questions

The scenarios identify the following matters requiring further clarification.

| ID     | Open Question / Risk                                                                           | Required Action                                                      |
| ------ | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| QA-R01 | Can the selected hosting environment support 500 concurrent users while keeping CPU below 70%? | Validate using deployment capacity estimates and load tests.         |
| QA-R02 | Is 99.5% availability achievable with the selected hosting and deployment arrangement?         | Confirm hosting capabilities, monitoring, and recovery arrangements. |
| QA-R03 | Is the 5 MB document upload limit an approved policy?                                          | Confirm with stakeholders.                                           |
| QA-R04 | What is the expected maximum time for notification delivery?                                   | Define a notification service expectation.                           |
| QA-R05 | What retry limits and recovery rules should apply to Celery tasks?                             | Agree and document task-processing policies.                         |
| QA-R06 | Which accessibility requirements will be included in the formal acceptance criteria?           | Review WCAG 2.2 and validate with representative users.              |
| QA-R07 | Which usability tasks should be included in user testing?                                      | Define role-specific test tasks.                                     |
| QA-R08 | What is the expected report-generation workload?                                               | Identify report types, data volumes, and processing expectations.    |
| QA-R09 | What backup retention period and backup storage arrangements are required?                     | Confirm operational and privacy requirements.                        |
| QA-R10 | Which logging and monitoring tools will be used in staging and production?                     | Agree on monitoring and operational tooling.                         |

---

## 13. Verification Strategy

The quality scenarios should be verified through a combination of automated and manual evaluation.

| Verification Method          | Purpose                                                     | Relevant Scenarios                  |
| ---------------------------- | ----------------------------------------------------------- | ----------------------------------- |
| k6 load testing              | Measure response times, throughput, and capacity            | QA-PERF-01, QA-PERF-02, QA-SCALE-01 |
| Database restoration drill   | Verify backup integrity and recovery objectives             | QA-REL-02                           |
| Availability monitoring      | Measure service availability during core hours              | QA-REL-01                           |
| Failure simulation           | Verify background task recovery behaviour                   | QA-REL-03                           |
| Role-based integration tests | Verify access permissions and resource ownership            | QA-SEC-01                           |
| Security scanning            | Detect dependency, code, and secret-related security issues | QA-SEC-02                           |
| Document access tests        | Verify upload and retrieval restrictions                    | QA-SEC-03, QA-SCALE-02              |
| Usability testing            | Measure task completion and identify interaction problems   | QA-USA-01                           |
| Accessibility testing        | Evaluate keyboard operation and WCAG criteria               | QA-USA-02                           |
| Code coverage and CI checks  | Verify testability and regression protection                | QA-MAINT-01, QA-MAINT-02            |
| Health and log inspection    | Verify monitoring and error visibility                      | QA-MAINT-03                         |

Verification results should be recorded as evidence rather than assumed from architectural design alone.

---

## 14. References

### Project Sources

1. `docs/requirements.md` — Version 2.0, revised draft, particularly Section 6: Non-Functional Requirements.
2. `docs/architecture/c4-level-2.md` — Container Architecture.
3. `docs/architecture/c4-level-3.md` — Component Architecture.
4. `docs/adr/ADR-001-modular-monolith-architecture.md`.
5. `docs/adr/ADR-002-fastapi-python-backend.md`.
6. `docs/adr/ADR-003-celery-redis-background-processing.md`.

### External Research Sources

1. Carnegie Mellon University Software Engineering Institute — Quality Attribute Scenarios and architecture analysis.<https://www.sei.cmu.edu/>
2. Google Site Reliability Engineering — Availability Table.<https://sre.google/sre-book/availability-table/>
3. OWASP Cheat Sheet Series — Authorization Testing Automation.<https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Testing_Automation_Cheat_Sheet.html>
4. OWASP Cheat Sheet Series — Authorization.<https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html>
5. World Wide Web Consortium — Web Content Accessibility Guidelines (WCAG) 2.2.<https://www.w3.org/TR/wcag/>
6. Google Site Reliability Engineering — Error Budget Policy for Service Reliability.
   <https://sre.google/workbook/error-budget-policy/>

---

## 15. Conclusion

This document identifies six important quality attributes for the Internship and Industrial Attachment Management Portal and translates them into measurable architecture scenarios.

The scenarios preserve the existing non-functional requirement targets and introduce additional proposed criteria where the current requirements document does not define measurable expectations.

The scenarios provide a basis for evaluating architecture decisions, guiding implementation, planning testing activities, and assessing whether the deployed portal satisfies its expected quality characteristics.

The document remains subject to team review and validation, particularly for proposed usability targets, deployment capacity, accessibility expectations, and background-task recovery policies.

---

## 16. Review and Acceptance Checklist

- [ ] Performance efficiency scenarios are defined and measurable.
- [ ] Reliability and availability scenarios are defined.
- [ ] Backup and recovery targets are included.
- [ ] Security scenarios reflect the four confirmed user roles.
- [ ] Resource ownership and document access restrictions are addressed.
- [ ] Usability scenarios cover core workflow completion.
- [ ] Accessibility is considered.
- [ ] Maintainability scenarios address modularity, testing, and monitoring.
- [ ] Scalability scenarios address 500 concurrent users and document uploads.
- [ ] Each scenario contains source, stimulus, environment, artifact, response, and response measure.
- [ ] Architectural implications are documented.
- [ ] Existing NFR targets have not been silently changed.
- [ ] Additional proposed targets are clearly identified.
- [ ] Scenarios are reviewed by the team.
- [ ] The document is committed to `docs/architecture/quality-attribute-scenarios.md`.
# Quality Attribute Scenarios — Internship and Industrial Attachment Portal

| Document Information | Details                                                                                                           |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Issue                | #26 — M2-05: Identify and Develop Quality-Attribute Scenarios                                                    |
| Milestone            | M2 — Architecture                                                                                                |
| Version              | 1.0                                                                                                               |
| Status               | Draft — Pending Team Review                                                                                      |
| Date                 | 28 November 2026                                                                                                  |
| Related Documents    | `docs/requirements.md`, `docs/architecture/c4-level-2.md`, `docs/architecture/c4-level-3.md`, `docs/adr/` |

---

## 1. Introduction

### 1.1 Purpose

This document identifies the most important quality attributes of the Internship and Industrial Attachment Management Portal and translates them into measurable architecture scenarios.

Quality attributes describe how well a system performs its required functions under particular conditions. They influence architectural decisions involving performance, reliability, security, usability, maintainability, and scalability.

The purpose of this document is to establish realistic situations that could challenge the portal and define how the system should respond.

Each scenario specifies:

1. **Source:** The person, system, or event that generates the stimulus.
2. **Stimulus:** The event or condition that challenges the system.
3. **Environment:** The conditions under which the stimulus occurs.
4. **Artifact:** The system component or area affected.
5. **Response:** The expected system behaviour.
6. **Response Measure:** The measurable criteria used to evaluate the response.

The scenarios will guide architectural design, implementation, testing, and quality evaluation.

### 1.2 Scope

The scenarios cover the following quality attributes:

- Performance efficiency.
- Reliability and availability.
- Security.
- Usability.
- Maintainability.
- Scalability.

They are based primarily on the six non-functional requirements in `docs/requirements.md`.

Where an additional measurable target is proposed because the requirements document does not define one, it is explicitly labelled as a proposed target requiring team validation.

### 1.3 Architectural Context

The portal uses the following agreed technology direction:

| Layer                    | Technology                            |
| ------------------------ | ------------------------------------- |
| Frontend                 | React, Vite, TypeScript, Tailwind CSS |
| Backend                  | FastAPI, Python 3.11+                 |
| Primary database         | PostgreSQL                            |
| Background processing    | Celery                                |
| Message broker and cache | Redis                                 |
| Containerisation         | Docker and Docker Compose             |
| CI/CD                    | GitHub Actions                        |

The backend follows a modular monolith architecture. Its functional components include authentication, user management, company registration, opportunities, applications, interviews, placements, logbooks, reporting, documents, and notifications.

The architecture uses PostgreSQL as the authoritative business-data store. Redis supports background-job brokering and caching where appropriate.

---

## 2. Quality Attribute Prioritisation

The following attributes have been selected based on the portal's business workflows, operational requirements, security boundaries, and expected usage.

| Quality Attribute            | Priority | Reason                                                                                                                         |
| ---------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Security                     | Critical | The portal handles personal, academic, company, application, and placement information.                                        |
| Reliability and Availability | Critical | Users must be able to access important workflows during university operating hours, and persisted records must be recoverable. |
| Performance Efficiency       | High     | Students and company representatives need responsive access to opportunities, applications, and reports.                       |
| Scalability                  | High     | The portal must support increased usage during peak internship application periods.                                            |
| Maintainability              | High     | The team must be able to modify, test, and extend the application without introducing unnecessary regressions.                 |
| Usability                    | High     | Students and university/company users must be able to complete workflows accurately and understand their current status.       |

Priorities are qualitative design priorities, not measured system results.

---

## 3. Performance Efficiency Scenarios

Performance efficiency concerns the response time and resource utilisation of the system when processing requests.

The main performance requirements are defined in NFR-01 and NFR-03.

### QA-PERF-01: Opportunity Catalogue Response Time

**Related requirement:** NFR-01

| Scenario Element | Description                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Source           | Student                                                                                                                  |
| Stimulus         | The student searches or browses published internship opportunities.                                                      |
| Environment      | Normal operating conditions with up to 100 concurrent virtual users and representative opportunity records.              |
| Artifact         | React frontend, FastAPI API, opportunity module, and PostgreSQL database.                                                |
| Response         | The system retrieves matching published opportunities and returns the results without unnecessary delay.                 |
| Response Measure | The 95th percentile (p95) response time for standard read endpoints must be ≤ 500 ms under the defined test conditions. |

**Architectural implications:**

- Implement database indexes for frequently queried opportunity fields.
- Use pagination for opportunity catalogue results.
- Avoid retrieving unnecessary fields.
- Optimise database queries.
- Use caching where it provides measurable benefit.
- Keep request-processing logic efficient.
- Measure response-time percentiles during load testing.

**Verification:**

Use k6 to simulate up to 100 concurrent virtual users. Record p50, p95, p99 response times and error rates.

### QA-PERF-02: Complex Report and Dashboard Queries

**Related requirement:** NFR-01

| Scenario Element | Description                                                                                                       |
| ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| Source           | University Supervisor                                                                                             |
| Stimulus         | The supervisor requests a report or dashboard containing aggregated portal information.                           |
| Environment      | Normal operating conditions with representative historical records and up to 100 concurrent virtual users.        |
| Artifact         | Reporting component, API application, and PostgreSQL database.                                                    |
| Response         | The system retrieves and processes the required information and returns the report or dashboard results.          |
| Response Measure | The p95 response time for complex report/dashboard queries must be ≤ 1,000 ms under the defined test conditions. |

**Architectural implications:**

- Optimise aggregation queries.
- Use appropriate database indexes.
- Avoid unnecessary repeated database queries.
- Retrieve only the information needed for the requested report.
- Consider asynchronous report generation when a report is too expensive to produce within a normal request.
- Use pagination or filtering for large result sets.

**Verification:**

Execute representative dashboard and reporting queries under the defined 100-user load test. Measure p95 response time and database resource utilisation.

---

## 4. Reliability and Availability Scenarios

Reliability concerns the ability of the system to operate correctly and recover from failures.

Availability concerns whether the system remains accessible when users need it.

The main requirements are NFR-02 and NFR-04.

### QA-REL-01: Portal Availability During University Operating Hours

**Related requirement:** NFR-02

| Scenario Element | Description                                                                                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student, Company Representative, University Supervisor, or University Administrator                                                                                             |
| Stimulus         | A user attempts to access a portal function during university operating hours.                                                                                                  |
| Environment      | Normal production or staging operation during 08:00–18:00 GMT, Monday–Friday.                                                                                                 |
| Artifact         | Web application, API application, database connectivity, and supporting infrastructure.                                                                                         |
| Response         | The portal remains accessible and responds to valid requests. Service failures are detected and recorded.                                                                       |
| Response Measure | Monthly availability must be at least 99.5% during the defined operating hours, excluding separately documented planned maintenance according to the agreed measurement policy. |

**Architectural implications:**

- Expose a health endpoint.
- Monitor service availability.
- Separate health monitoring from normal business operations.
- Use controlled application error handling.
- Configure appropriate service restart and recovery behaviour.
- Monitor database connectivity and other critical dependencies.
- Document deployment and recovery procedures.
- Avoid unnecessary single points of failure where deployment capacity permits.

**Verification:**

Monitor `/health` at five-minute intervals and calculate monthly availability during the defined operating window.

The 99.5% target is a proposed service objective, not a guarantee provided by the hosting provider.

### QA-REL-02: Database Backup and Recovery

**Related requirement:** NFR-04

| Scenario Element | Description                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------------- |
| Source           | Database failure, infrastructure failure, or authorised recovery administrator.                           |
| Stimulus         | The primary database becomes unavailable or persisted data must be restored after a failure.              |
| Environment      | The deployed system experiences a failure requiring database restoration.                                 |
| Artifact         | PostgreSQL database, backup storage, and recovery procedures.                                             |
| Response         | The system restores the latest valid protected backup and resumes normal operation after recovery checks. |
| Response Measure | Database backups must occur at least every 24 hours; RPO must be ≤ 24 hours; RTO must be ≤ 2 hours.     |

**Architectural implications:**

- Configure automated database backups.
- Store backups separately from the primary database.
- Restrict access to backup files.
- Document database restoration procedures.
- Verify backup integrity.
- Conduct restoration drills in a non-production environment.
- Monitor backup completion and failures.

**Verification:**

Perform a database restoration drill. Record the backup timestamp, restored data point, recovery start time, recovery completion time, and validation results.

The restoration test must demonstrate compliance with the proposed RPO and RTO targets.

### QA-REL-03: Background Task Failure

**Related architecture:** ADR-003 — Celery and Redis

| Scenario Element | Description                                                                                                                                                                      |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Celery worker or Redis broker failure.                                                                                                                                           |
| Stimulus         | A notification or report-generation task cannot be processed because the worker or broker becomes temporarily unavailable.                                                       |
| Environment      | The API application is running, but background-processing infrastructure is experiencing a failure.                                                                              |
| Artifact         | Notification component, Background Job Adapter, Redis broker, and Celery worker.                                                                                                 |
| Response         | The application records the task-dispatch or processing failure, applies the configured recovery/retry strategy, and avoids silently treating an uncompleted task as successful. |
| Response Measure | Failed tasks must be observable through logs or task monitoring; configured retries must be applied; repeated execution must not create duplicate business effects.              |

**Architectural implications:**

- Separate background task execution from API request processing.
- Configure task retry policies.
- Monitor worker availability and queue health.
- Design retryable tasks to be idempotent.
- Keep authoritative business records in PostgreSQL.
- Record task failures and outcomes.
- Define a recovery procedure for tasks that cannot be completed.

**Verification:**

Simulate worker unavailability and a recoverable task failure. Confirm that the failure is observable and that recovery does not produce duplicate business records or notifications.

**Note:** A numerical task-completion time and retry limit have not been specified in the requirements. These should be agreed upon after the team defines the notification and reporting service expectations.

---

## 5. Security Scenarios

Security protects the confidentiality, integrity, authenticity, and accountability of system information.

The main requirement is NFR-06.

### QA-SEC-01: Unauthorised Access to Protected Records

**Related requirement:** NFR-06

| Scenario Element | Description                                                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An unauthenticated or authenticated user attempting an unauthorised action.                                                                                               |
| Stimulus         | The user attempts to access a protected resource or perform an operation outside their assigned role or ownership permissions.                                            |
| Environment      | Normal operation, including attempts to access another student's records, another company's applications, or restricted administrative functions.                         |
| Artifact         | Authentication component, authorisation component, API endpoints, and protected database records.                                                                         |
| Response         | The API rejects the request without disclosing protected information. Unauthenticated requests receive HTTP 401; authenticated users without permission receive HTTP 403. |
| Response Measure | All defined role-and-resource permission test cases must produce the expected allow/deny result. No unauthorised test case may retrieve or modify protected data.         |

**Architectural implications:**

- Enforce server-side authorisation.
- Apply role-based access control.
- Validate resource ownership.
- Deny access by default where permission is not established.
- Centralise reusable authorisation policies.
- Protect API endpoints and document retrieval operations.
- Maintain audit information for sensitive business decisions.
- Avoid relying on frontend restrictions as security controls.

**Important role boundaries:**

- Only the University Supervisor confirms or rejects company registrations.
- Only the Company Representative performs company-side application decisions, interview scheduling, interview outcome recording, and formal placement.
- The University Administrator has read-only access to submitted reports.
- Students must not access another student's private applications or logbook records.
- Company Representatives must not access another company's private records.

**Verification:**

Create automated integration tests covering the role-permission matrix and resource ownership checks. Test both allowed and forbidden operations.

### QA-SEC-02: Protection of Passwords and Authentication Information

**Related requirement:** NFR-06

| Scenario Element | Description                                                                                                                                                                 |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An unauthorised individual attempting to obtain authentication information, or a user submitting credentials.                                                               |
| Stimulus         | The system receives login credentials or stores authentication information.                                                                                                 |
| Environment      | Normal account registration, authentication, database storage, and application logging.                                                                                     |
| Artifact         | Authentication component, database, configuration, and logging infrastructure.                                                                                              |
| Response         | Passwords are processed using an approved adaptive password-hashing algorithm. Authentication secrets are not exposed through responses, logs, or unauthorised data access. |
| Response Measure | Stored passwords must not be plaintext; the configured password-hashing algorithm must be verified; automated security checks must detect prohibited secret exposure.       |

**Architectural implications:**

- Use an approved adaptive hashing algorithm such as Argon2 or bcrypt.
- Never store plaintext passwords.
- Keep secrets outside source control.
- Restrict access to authentication data.
- Avoid logging credentials, tokens, or passwords.
- Use secure transport for authentication requests.
- Apply secure session or token handling.

**Verification:**

Inspect authentication storage and application logs. Run automated secret scanning and relevant security tests.

### QA-SEC-03: Secure Document Access

**Related requirements:** NFR-06 and FR-DOC-003

| Scenario Element | Description                                                                                                                                                      |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An authenticated user attempting to access an uploaded document.                                                                                                 |
| Stimulus         | The user requests a document associated with a record they are not authorised to access.                                                                         |
| Environment      | Normal portal operation with multiple students and company records.                                                                                              |
| Artifact         | Document Management Component, Storage Adapter, authorisation component, and document storage.                                                                   |
| Response         | The system verifies the user's permissions before returning the file or generating access to it. Unauthorised requests are denied without exposing the document. |
| Response Measure | All unauthorised document-access test cases must be denied, and no protected file contents or unrestricted storage references may be disclosed.                  |

**Architectural implications:**

- Store document metadata separately from file contents.
- Validate document ownership and permissions before retrieval.
- Avoid public document-storage access.
- Validate permitted file types and file sizes.
- Use controlled download mechanisms.
- Protect storage credentials.
- Keep sensitive file information out of application logs.

**Verification:**

Test document upload and retrieval with authorised and unauthorised accounts. Confirm that unauthorised requests cannot retrieve file contents.

---

## 6. Usability Scenarios

Usability concerns how effectively and efficiently users can interact with the portal and complete their tasks.

The current six NFRs do not define numerical usability targets. Therefore, the following targets are proposed for team review rather than treated as existing approved requirements.

### QA-USA-01: Successful Completion of Core User Workflows

**Related requirements:** Functional requirements and user stories across the portal.

| Scenario Element | Description                                                                                                                                                                        |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student, Company Representative, University Supervisor, or University Administrator.                                                                                               |
| Stimulus         | The user attempts to complete a core workflow using the portal interface.                                                                                                          |
| Environment      | Usability testing with representative users using the supported browser environment.                                                                                               |
| Artifact         | React frontend, navigation, forms, dashboards, and workflow status displays.                                                                                                       |
| Response         | The interface presents clear actions, understandable feedback, validation messages, and visible workflow statuses that allow the user to complete the intended task.               |
| Response Measure | Proposed target: at least 90% of representative test participants complete their assigned core tasks without assistance. Critical workflow errors should be recorded and reviewed. |

**Architectural implications:**

- Provide role-specific dashboards.
- Use consistent navigation and terminology.
- Provide clear form labels and validation feedback.
- Show application, interview, and placement statuses separately.
- Confirm important actions before irreversible operations.
- Provide clear error messages and recovery guidance.
- Avoid exposing actions that are irrelevant to the user's role.

**Verification:**

Conduct usability testing with representative users from the four roles. Record task completion, errors, assistance required, and user feedback.

### QA-USA-02: Accessible Navigation and Form Interaction

**Related quality consideration:** Web accessibility and inclusive usability.

| Scenario Element | Description                                                                                                                                              |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A user navigating with a keyboard or assistive technology.                                                                                               |
| Stimulus         | The user attempts to navigate the portal, complete forms, and operate interactive controls without relying solely on a mouse.                            |
| Environment      | Supported browsers with keyboard-only navigation and relevant assistive technologies.                                                                    |
| Artifact         | Frontend components, form controls, navigation, labels, focus management, and error messages.                                                            |
| Response         | The interface exposes meaningful labels, logical focus order, keyboard-operable controls, and understandable validation feedback.                        |
| Response Measure | Proposed target: all critical workflows are keyboard-operable, and the team conducts an accessibility review against WCAG 2.2 Level AA success criteria. |

**Architectural implications:**

- Use semantic HTML elements.
- Provide accessible labels for controls.
- Maintain visible keyboard focus.
- Ensure forms expose validation errors clearly.
- Provide meaningful text alternatives where required.
- Avoid controls that depend exclusively on mouse interaction.
- Test important workflows using keyboard navigation and assistive technologies.

**Verification:**

Perform a manual keyboard-accessibility review and automated accessibility checks. Evaluate applicable WCAG 2.2 Level AA criteria.

**Note:** This is a proposed accessibility target. It is not an existing numerical usability NFR in the requirements document.

---

## 7. Maintainability Scenarios

Maintainability concerns how easily developers can understand, modify, test, and extend the application.

The primary requirement is NFR-05.

### QA-MAINT-01: Modification of an Existing Functional Module

**Related requirement:** NFR-05
**Related architecture:** ADR-001 and M2-03

| Scenario Element | Description                                                                                                                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A developer assigned to modify an existing portal feature.                                                                                                                                    |
| Stimulus         | A change is requested in one functional area, such as opportunity management or application processing.                                                                                       |
| Environment      | Normal development using the modular monolith architecture and the team's GitHub pull-request workflow.                                                                                       |
| Artifact         | Relevant application module, shared interfaces, automated tests, and CI pipeline.                                                                                                             |
| Response         | The developer can identify the responsible module, implement the change, run relevant tests, and submit the change without unnecessary modifications to unrelated modules.                    |
| Response Measure | Proposed target: a change confined to one functional module should not require changes to unrelated modules unless a documented dependency exists. All relevant tests must pass before merge. |

**Architectural implications:**

- Maintain clear module boundaries.
- Separate API routes, business logic, and persistence.
- Avoid circular dependencies.
- Use consistent naming and coding standards.
- Maintain reusable interfaces.
- Document significant architectural changes.
- Require code review for integration into `develop`.

**Verification:**

Review a sample feature change and inspect its pull request, modified files, module dependencies, and automated test results.

### QA-MAINT-02: Detection of Code Regressions

**Related requirement:** NFR-05

| Scenario Element | Description                                                                                                                                                             |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A developer submitting a code change.                                                                                                                                   |
| Stimulus         | A pull request introduces a modification that may affect existing behaviour.                                                                                            |
| Environment      | Automated GitHub Actions CI execution.                                                                                                                                  |
| Artifact         | Automated tests, coverage reporting, linting, and code-quality checks.                                                                                                  |
| Response         | The CI pipeline executes the required quality checks and identifies failing tests, unacceptable coverage, or configured quality violations before the change is merged. |
| Response Measure | Domain-code branch coverage must be at least 70%. Required CI checks must pass before merge under the team's agreed review process.                                     |

**Architectural implications:**

- Organise code for testability.
- Use unit and integration tests.
- Maintain a consistent testing structure.
- Configure automated coverage reporting.
- Integrate linting and formatting checks.
- Use CI quality gates.
- Keep testable business logic separate from framework-specific request handling.

**Verification:**

Submit a test change that causes a controlled failure and confirm that CI reports the failure. Inspect the branch coverage report to verify the 70% threshold.

### QA-MAINT-03: Health Monitoring and Diagnosis

**Related requirement:** NFR-05

| Scenario Element | Description                                                                                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Source           | Monitoring service or system operator.                                                                                                                                                           |
| Stimulus         | A monitoring check requests the application's health status, or an application error occurs.                                                                                                     |
| Environment      | Running staging or production environment.                                                                                                                                                       |
| Artifact         | FastAPI health endpoint, application logging, and critical dependency checks.                                                                                                                    |
| Response         | The application exposes its health status and records relevant operational errors in structured logs without exposing sensitive information.                                                     |
| Response Measure | `/health` returns HTTP 200 when the application is healthy. Application errors are recorded in structured logs, and logs do not expose passwords, tokens, or unnecessary personal information. |

**Architectural implications:**

- Provide a health endpoint.
- Use structured application logging.
- Separate liveness and readiness checks where appropriate.
- Avoid logging sensitive information.
- Monitor critical application dependencies.
- Document health-check interpretation and operational response.

**Verification:**

Test the health endpoint under healthy and dependency-failure conditions. Inspect structured logs for required information and sensitive-data leakage.

---

## 8. Scalability Scenarios

Scalability concerns the system's ability to handle increased demand without unacceptable performance degradation.

The primary requirement is NFR-03.

### QA-SCALE-01: Peak Concurrent Application Period

**Related requirement:** NFR-03

| Scenario Element | Description                                                                                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Students, Company Representatives, and other portal users.                                                                                                                 |
| Stimulus         | A large number of users access the portal simultaneously during a major internship opportunity publication or application period.                                          |
| Environment      | Peak-load test with up to 500 concurrent virtual users using representative application data.                                                                              |
| Artifact         | React frontend, FastAPI API, PostgreSQL database, and supporting infrastructure.                                                                                           |
| Response         | The system continues processing valid requests without crashing or unacceptable resource exhaustion.                                                                       |
| Response Measure | The system must support a test load of up to 500 concurrent virtual users while application-server CPU utilisation remains below 70% during the defined steady-state test. |

**Architectural implications:**

- Keep the API application stateless where practical.
- Use appropriate database connection management.
- Optimise database queries and indexes.
- Use pagination for large datasets.
- Apply caching where justified.
- Avoid unnecessary synchronous operations.
- Use background processing for suitable long-running tasks.
- Monitor CPU, memory, database connections, and request errors.
- Evaluate horizontal scaling where deployment infrastructure supports it.

**Verification:**

Use k6 to ramp up to 500 virtual users. Record CPU, memory, p95 response time, error rate, and database performance.

**Important distinction:**

NFR-01 defines response-time targets under up to 100 concurrent virtual users. NFR-03 defines capacity and CPU targets at up to 500 concurrent virtual users. The team must not assume that the 100-user response-time targets are automatically guaranteed at 500 users.

### QA-SCALE-02: Document Upload Capacity

**Related requirement:** NFR-03 and FR-DOC-002

| Scenario Element | Description                                                                                                                                                                                                           |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student or Company Representative.                                                                                                                                                                                    |
| Stimulus         | The user uploads a permitted document, such as a CV, with a file size approaching the defined maximum.                                                                                                                |
| Environment      | Normal operation with concurrent portal usage.                                                                                                                                                                        |
| Artifact         | Document Management Component, API upload handling, and document storage.                                                                                                                                             |
| Response         | The system validates the file, processes the upload, stores the document, and associates it with the correct authorised record.                                                                                       |
| Response Measure | Proposed requirement target: files up to 5 MB per upload must be accepted when their file type and access rules are valid. Files exceeding the approved size limit must be rejected with a clear validation response. |

**Architectural implications:**

- Configure upload-size limits.
- Validate file types and content where appropriate.
- Avoid storing large file contents directly as database blobs.
- Store document metadata in PostgreSQL.
- Use a document-storage abstraction.
- Enforce access controls for upload and retrieval.
- Handle storage failures safely.

**Verification:**

Test uploads at the approved maximum size, below the maximum, and above the maximum. Confirm correct validation, storage, record association, and access control.

**Note:** The 5 MB limit is listed as a proposed target in NFR-03 and remains subject to policy confirmation.

---

## 9. Summary of Scenario Acceptance Targets

The following table consolidates the measurable response criteria.

| ID          | Quality Attribute | Acceptance Target                                                                                              | Source                     |
| ----------- | ----------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------- |
| QA-PERF-01  | Performance       | p95 ≤ 500 ms for standard read endpoints under up to 100 concurrent virtual users                             | NFR-01                     |
| QA-PERF-02  | Performance       | p95 ≤ 1,000 ms for complex report/dashboard queries under up to 100 concurrent virtual users                  | NFR-01                     |
| QA-REL-01   | Availability      | ≥ 99.5% monthly availability during 08:00–18:00 GMT, Monday–Friday                                          | NFR-02                     |
| QA-REL-02   | Recoverability    | Daily backups; RPO ≤ 24 hours; RTO ≤ 2 hours                                                                 | NFR-04                     |
| QA-REL-03   | Reliability       | Task failures observable; configured retries applied; no duplicate business effects                            | Proposed scenario criteria |
| QA-SEC-01   | Security          | All defined role/resource permission tests return expected allow/deny results; no unauthorised data disclosure | NFR-06                     |
| QA-SEC-02   | Security          | No plaintext password storage or prohibited secret exposure                                                    | NFR-06                     |
| QA-SEC-03   | Security          | All unauthorised document-access tests are denied                                                              | NFR-06 / FR-DOC-003        |
| QA-USA-01   | Usability         | ≥ 90% proposed core-task completion without assistance                                                        | Proposed target            |
| QA-USA-02   | Usability         | Critical workflows keyboard-operable; review against WCAG 2.2 AA                                               | Proposed target            |
| QA-MAINT-01 | Maintainability   | Changes remain within responsible modules unless documented dependencies exist                                 | Proposed scenario criteria |
| QA-MAINT-02 | Maintainability   | Domain-code branch coverage ≥ 70%; required CI checks pass                                                    | NFR-05                     |
| QA-MAINT-03 | Maintainability   | Healthy `/health` returns HTTP 200; structured logs exclude sensitive information                            | NFR-05                     |
| QA-SCALE-01 | Scalability       | Up to 500 concurrent virtual users; CPU below 70% during steady-state test                                     | NFR-03                     |
| QA-SCALE-02 | Scalability       | Uploads up to 5 MB accepted when permitted; oversized files rejected                                           | NFR-03                     |

---

## 10. Architectural Implications Across the System

The scenarios produce the following architectural considerations.

| Architectural Area    | Required Considerations                                                                 | Related Scenarios                 |
| --------------------- | --------------------------------------------------------------------------------------- | --------------------------------- |
| API design            | Efficient endpoints, request validation, pagination, consistent error handling          | QA-PERF-01, QA-PERF-02            |
| Database              | Indexing, query optimisation, transactions, connection management, backup procedures    | QA-PERF-01, QA-PERF-02, QA-REL-02 |
| Authentication        | Secure password hashing and authentication handling                                     | QA-SEC-02                         |
| Authorisation         | Server-side role and resource ownership enforcement                                     | QA-SEC-01, QA-SEC-03              |
| Frontend              | Clear navigation, form feedback, keyboard accessibility, understandable status displays | QA-USA-01, QA-USA-02              |
| Modular monolith      | Clear component responsibilities, low coupling, testable module boundaries              | QA-MAINT-01                       |
| CI/CD                 | Automated tests, coverage gates, linting, and quality checks                            | QA-MAINT-02                       |
| Monitoring            | Health endpoints, structured logs, service monitoring                                   | QA-REL-01, QA-MAINT-03            |
| Background processing | Separate worker, retry handling, task monitoring, idempotency                           | QA-REL-03                         |
| Document storage      | File validation, protected storage, metadata separation                                 | QA-SEC-03, QA-SCALE-02            |
| Deployment            | Resource monitoring and deployment capacity evaluation                                  | QA-REL-01, QA-SCALE-01            |

---

## 11. Consistency with Non-Functional Requirements

The scenarios have been mapped to the six NFRs in the requirements document.

| NFR    | Requirement Area                           | Related Scenarios                     | Consistency                                                                                     |
| ------ | ------------------------------------------ | ------------------------------------- | ----------------------------------------------------------------------------------------------- |
| NFR-01 | Performance efficiency — response time    | QA-PERF-01, QA-PERF-02                | Retains the existing 500 ms and 1,000 ms p95 targets and 100-user test condition.               |
| NFR-02 | Reliability — availability                | QA-REL-01                             | Retains the 99.5% monthly availability target and operating window.                             |
| NFR-03 | Performance efficiency — capacity         | QA-SCALE-01, QA-SCALE-02              | Retains the 500-user, 70% CPU, and proposed 5 MB upload targets.                                |
| NFR-04 | Reliability — backup and recovery         | QA-REL-02                             | Retains daily backups, RPO ≤ 24 hours, and RTO ≤ 2 hours.                                     |
| NFR-05 | Maintainability and operational monitoring | QA-MAINT-01, QA-MAINT-02, QA-MAINT-03 | Retains the health endpoint, structured logging, and 70% branch-coverage target.                |
| NFR-06 | Security                                   | QA-SEC-01, QA-SEC-02, QA-SEC-03       | Retains role-based access, HTTP 401/403, adaptive password hashing, and secure document access. |

### 11.1 Additional Proposed Quality Targets

The current requirements document does not provide numerical acceptance targets for every quality attribute.

The following additions are therefore proposed for team review:

- Core-task completion target of at least 90%.
- Keyboard operability for critical workflows.
- Review against WCAG 2.2 Level AA.
- Explicit task failure visibility and retry behaviour.
- Permission-matrix test coverage.
- Defined module-change and testability expectations.

These additions should be incorporated into the requirements document only after team and stakeholder agreement.

---

## 12. Risks and Open Questions

The scenarios identify the following matters requiring further clarification.

| ID     | Open Question / Risk                                                                           | Required Action                                                      |
| ------ | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| QA-R01 | Can the selected hosting environment support 500 concurrent users while keeping CPU below 70%? | Validate using deployment capacity estimates and load tests.         |
| QA-R02 | Is 99.5% availability achievable with the selected hosting and deployment arrangement?         | Confirm hosting capabilities, monitoring, and recovery arrangements. |
| QA-R03 | Is the 5 MB document upload limit an approved policy?                                          | Confirm with stakeholders.                                           |
| QA-R04 | What is the expected maximum time for notification delivery?                                   | Define a notification service expectation.                           |
| QA-R05 | What retry limits and recovery rules should apply to Celery tasks?                             | Agree and document task-processing policies.                         |
| QA-R06 | Which accessibility requirements will be included in the formal acceptance criteria?           | Review WCAG 2.2 and validate with representative users.              |
| QA-R07 | Which usability tasks should be included in user testing?                                      | Define role-specific test tasks.                                     |
| QA-R08 | What is the expected report-generation workload?                                               | Identify report types, data volumes, and processing expectations.    |
| QA-R09 | What backup retention period and backup storage arrangements are required?                     | Confirm operational and privacy requirements.                        |
| QA-R10 | Which logging and monitoring tools will be used in staging and production?                     | Agree on monitoring and operational tooling.                         |

---

## 13. Verification Strategy

The quality scenarios should be verified through a combination of automated and manual evaluation.

| Verification Method          | Purpose                                                     | Relevant Scenarios                  |
| ---------------------------- | ----------------------------------------------------------- | ----------------------------------- |
| k6 load testing              | Measure response times, throughput, and capacity            | QA-PERF-01, QA-PERF-02, QA-SCALE-01 |
| Database restoration drill   | Verify backup integrity and recovery objectives             | QA-REL-02                           |
| Availability monitoring      | Measure service availability during core hours              | QA-REL-01                           |
| Failure simulation           | Verify background task recovery behaviour                   | QA-REL-03                           |
| Role-based integration tests | Verify access permissions and resource ownership            | QA-SEC-01                           |
| Security scanning            | Detect dependency, code, and secret-related security issues | QA-SEC-02                           |
| Document access tests        | Verify upload and retrieval restrictions                    | QA-SEC-03, QA-SCALE-02              |
| Usability testing            | Measure task completion and identify interaction problems   | QA-USA-01                           |
| Accessibility testing        | Evaluate keyboard operation and WCAG criteria               | QA-USA-02                           |
| Code coverage and CI checks  | Verify testability and regression protection                | QA-MAINT-01, QA-MAINT-02            |
| Health and log inspection    | Verify monitoring and error visibility                      | QA-MAINT-03                         |

Verification results should be recorded as evidence rather than assumed from architectural design alone.

---

## 14. References

### Project Sources

1. `docs/requirements.md` — Version 2.0, revised draft, particularly Section 6: Non-Functional Requirements.
2. `docs/architecture/c4-level-2.md` — Container Architecture.
3. `docs/architecture/c4-level-3.md` — Component Architecture.
4. `docs/adr/ADR-001-modular-monolith-architecture.md`.
5. `docs/adr/ADR-002-fastapi-python-backend.md`.
6. `docs/adr/ADR-003-celery-redis-background-processing.md`.

### External Research Sources

1. Carnegie Mellon University Software Engineering Institute — Quality Attribute Scenarios and architecture analysis.https://www.sei.cmu.edu/
2. Google Site Reliability Engineering — Availability Table.https://sre.google/sre-book/availability-table/
3. OWASP Cheat Sheet Series — Authorization Testing Automation.https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Testing_Automation_Cheat_Sheet.html
4. OWASP Cheat Sheet Series — Authorization.https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
5. World Wide Web Consortium — Web Content Accessibility Guidelines (WCAG) 2.2.https://www.w3.org/TR/wcag/
6. Google Site Reliability Engineering — Error Budget Policy for Service Reliability.
   https://sre.google/workbook/error-budget-policy/

---

## 15. Conclusion

This document identifies six important quality attributes for the Internship and Industrial Attachment Management Portal and translates them into measurable architecture scenarios.

The scenarios preserve the existing non-functional requirement targets and introduce additional proposed criteria where the current requirements document does not define measurable expectations.

The scenarios provide a basis for evaluating architecture decisions, guiding implementation, planning testing activities, and assessing whether the deployed portal satisfies its expected quality characteristics.

The document remains subject to team review and validation, particularly for proposed usability targets, deployment capacity, accessibility expectations, and background-task recovery policies.

---

## 16. Review and Acceptance Checklist

- [ ] Performance efficiency scenarios are defined and measurable.
- [ ] Reliability and availability scenarios are defined.
- [ ] Backup and recovery targets are included.
- [ ] Security scenarios reflect the four confirmed user roles.
- [ ] Resource ownership and document access restrictions are addressed.
- [ ] Usability scenarios cover core workflow completion.
- [ ] Accessibility is considered.
- [ ] Maintainability scenarios address modularity, testing, and monitoring.
- [ ] Scalability scenarios address 500 concurrent users and document uploads.
- [ ] Each scenario contains source, stimulus, environment, artifact, response, and response measure.
- [ ] Architectural implications are documented.
- [ ] Existing NFR targets have not been silently changed.
- [ ] Additional proposed targets are clearly identified.
- [ ] Scenarios are reviewed by the team.
- [ ] The document is committed to `docs/architecture/quality-attribute-scenarios.md`.
# Quality Attribute Scenarios — Internship and Industrial Attachment Portal

| Document Information | Details                                                                                                           |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Issue                | #26 — M2-05: Identify and Develop Quality-Attribute Scenarios                                                    |
| Milestone            | M2 — Architecture                                                                                                |
| Version              | 1.0                                                                                                               |
| Status               | Draft — Pending Team Review                                                                                      |
| Date                 | 28 November 2026                                                                                                  |
| Related Documents    | `docs/requirements.md`, `docs/architecture/c4-level-2.md`, `docs/architecture/c4-level-3.md`, `docs/adr/` |

---

## 1. Introduction

### 1.1 Purpose

This document identifies the most important quality attributes of the Internship and Industrial Attachment Management Portal and translates them into measurable architecture scenarios.

Quality attributes describe how well a system performs its required functions under particular conditions. They influence architectural decisions involving performance, reliability, security, usability, maintainability, and scalability.

The purpose of this document is to establish realistic situations that could challenge the portal and define how the system should respond.

Each scenario specifies:

1. **Source:** The person, system, or event that generates the stimulus.
2. **Stimulus:** The event or condition that challenges the system.
3. **Environment:** The conditions under which the stimulus occurs.
4. **Artifact:** The system component or area affected.
5. **Response:** The expected system behaviour.
6. **Response Measure:** The measurable criteria used to evaluate the response.

The scenarios will guide architectural design, implementation, testing, and quality evaluation.

### 1.2 Scope

The scenarios cover the following quality attributes:

- Performance efficiency.
- Reliability and availability.
- Security.
- Usability.
- Maintainability.
- Scalability.

They are based primarily on the six non-functional requirements in `docs/requirements.md`.

Where an additional measurable target is proposed because the requirements document does not define one, it is explicitly labelled as a proposed target requiring team validation.

### 1.3 Architectural Context

The portal uses the following agreed technology direction:

| Layer                    | Technology                            |
| ------------------------ | ------------------------------------- |
| Frontend                 | React, Vite, TypeScript, Tailwind CSS |
| Backend                  | FastAPI, Python 3.11+                 |
| Primary database         | PostgreSQL                            |
| Background processing    | Celery                                |
| Message broker and cache | Redis                                 |
| Containerisation         | Docker and Docker Compose             |
| CI/CD                    | GitHub Actions                        |

The backend follows a modular monolith architecture. Its functional components include authentication, user management, company registration, opportunities, applications, interviews, placements, logbooks, reporting, documents, and notifications.

The architecture uses PostgreSQL as the authoritative business-data store. Redis supports background-job brokering and caching where appropriate.

---

## 2. Quality Attribute Prioritisation

The following attributes have been selected based on the portal's business workflows, operational requirements, security boundaries, and expected usage.

| Quality Attribute            | Priority | Reason                                                                                                                         |
| ---------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Security                     | Critical | The portal handles personal, academic, company, application, and placement information.                                        |
| Reliability and Availability | Critical | Users must be able to access important workflows during university operating hours, and persisted records must be recoverable. |
| Performance Efficiency       | High     | Students and company representatives need responsive access to opportunities, applications, and reports.                       |
| Scalability                  | High     | The portal must support increased usage during peak internship application periods.                                            |
| Maintainability              | High     | The team must be able to modify, test, and extend the application without introducing unnecessary regressions.                 |
| Usability                    | High     | Students and university/company users must be able to complete workflows accurately and understand their current status.       |

Priorities are qualitative design priorities, not measured system results.

---

## 3. Performance Efficiency Scenarios

Performance efficiency concerns the response time and resource utilisation of the system when processing requests.

The main performance requirements are defined in NFR-01 and NFR-03.

### QA-PERF-01: Opportunity Catalogue Response Time

**Related requirement:** NFR-01

| Scenario Element | Description                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Source           | Student                                                                                                                  |
| Stimulus         | The student searches or browses published internship opportunities.                                                      |
| Environment      | Normal operating conditions with up to 100 concurrent virtual users and representative opportunity records.              |
| Artifact         | React frontend, FastAPI API, opportunity module, and PostgreSQL database.                                                |
| Response         | The system retrieves matching published opportunities and returns the results without unnecessary delay.                 |
| Response Measure | The 95th percentile (p95) response time for standard read endpoints must be ≤ 500 ms under the defined test conditions. |

**Architectural implications:**

- Implement database indexes for frequently queried opportunity fields.
- Use pagination for opportunity catalogue results.
- Avoid retrieving unnecessary fields.
- Optimise database queries.
- Use caching where it provides measurable benefit.
- Keep request-processing logic efficient.
- Measure response-time percentiles during load testing.

**Verification:**

Use k6 to simulate up to 100 concurrent virtual users. Record p50, p95, p99 response times and error rates.

### QA-PERF-02: Complex Report and Dashboard Queries

**Related requirement:** NFR-01

| Scenario Element | Description                                                                                                       |
| ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| Source           | University Supervisor                                                                                             |
| Stimulus         | The supervisor requests a report or dashboard containing aggregated portal information.                           |
| Environment      | Normal operating conditions with representative historical records and up to 100 concurrent virtual users.        |
| Artifact         | Reporting component, API application, and PostgreSQL database.                                                    |
| Response         | The system retrieves and processes the required information and returns the report or dashboard results.          |
| Response Measure | The p95 response time for complex report/dashboard queries must be ≤ 1,000 ms under the defined test conditions. |

**Architectural implications:**

- Optimise aggregation queries.
- Use appropriate database indexes.
- Avoid unnecessary repeated database queries.
- Retrieve only the information needed for the requested report.
- Consider asynchronous report generation when a report is too expensive to produce within a normal request.
- Use pagination or filtering for large result sets.

**Verification:**

Execute representative dashboard and reporting queries under the defined 100-user load test. Measure p95 response time and database resource utilisation.

---

## 4. Reliability and Availability Scenarios

Reliability concerns the ability of the system to operate correctly and recover from failures.

Availability concerns whether the system remains accessible when users need it.

The main requirements are NFR-02 and NFR-04.

### QA-REL-01: Portal Availability During University Operating Hours

**Related requirement:** NFR-02

| Scenario Element | Description                                                                                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student, Company Representative, University Supervisor, or University Administrator                                                                                             |
| Stimulus         | A user attempts to access a portal function during university operating hours.                                                                                                  |
| Environment      | Normal production or staging operation during 08:00–18:00 GMT, Monday–Friday.                                                                                                 |
| Artifact         | Web application, API application, database connectivity, and supporting infrastructure.                                                                                         |
| Response         | The portal remains accessible and responds to valid requests. Service failures are detected and recorded.                                                                       |
| Response Measure | Monthly availability must be at least 99.5% during the defined operating hours, excluding separately documented planned maintenance according to the agreed measurement policy. |

**Architectural implications:**

- Expose a health endpoint.
- Monitor service availability.
- Separate health monitoring from normal business operations.
- Use controlled application error handling.
- Configure appropriate service restart and recovery behaviour.
- Monitor database connectivity and other critical dependencies.
- Document deployment and recovery procedures.
- Avoid unnecessary single points of failure where deployment capacity permits.

**Verification:**

Monitor `/health` at five-minute intervals and calculate monthly availability during the defined operating window.

The 99.5% target is a proposed service objective, not a guarantee provided by the hosting provider.

### QA-REL-02: Database Backup and Recovery

**Related requirement:** NFR-04

| Scenario Element | Description                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------------- |
| Source           | Database failure, infrastructure failure, or authorised recovery administrator.                           |
| Stimulus         | The primary database becomes unavailable or persisted data must be restored after a failure.              |
| Environment      | The deployed system experiences a failure requiring database restoration.                                 |
| Artifact         | PostgreSQL database, backup storage, and recovery procedures.                                             |
| Response         | The system restores the latest valid protected backup and resumes normal operation after recovery checks. |
| Response Measure | Database backups must occur at least every 24 hours; RPO must be ≤ 24 hours; RTO must be ≤ 2 hours.     |

**Architectural implications:**

- Configure automated database backups.
- Store backups separately from the primary database.
- Restrict access to backup files.
- Document database restoration procedures.
- Verify backup integrity.
- Conduct restoration drills in a non-production environment.
- Monitor backup completion and failures.

**Verification:**

Perform a database restoration drill. Record the backup timestamp, restored data point, recovery start time, recovery completion time, and validation results.

The restoration test must demonstrate compliance with the proposed RPO and RTO targets.

### QA-REL-03: Background Task Failure

**Related architecture:** ADR-003 — Celery and Redis

| Scenario Element | Description                                                                                                                                                                      |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Celery worker or Redis broker failure.                                                                                                                                           |
| Stimulus         | A notification or report-generation task cannot be processed because the worker or broker becomes temporarily unavailable.                                                       |
| Environment      | The API application is running, but background-processing infrastructure is experiencing a failure.                                                                              |
| Artifact         | Notification component, Background Job Adapter, Redis broker, and Celery worker.                                                                                                 |
| Response         | The application records the task-dispatch or processing failure, applies the configured recovery/retry strategy, and avoids silently treating an uncompleted task as successful. |
| Response Measure | Failed tasks must be observable through logs or task monitoring; configured retries must be applied; repeated execution must not create duplicate business effects.              |

**Architectural implications:**

- Separate background task execution from API request processing.
- Configure task retry policies.
- Monitor worker availability and queue health.
- Design retryable tasks to be idempotent.
- Keep authoritative business records in PostgreSQL.
- Record task failures and outcomes.
- Define a recovery procedure for tasks that cannot be completed.

**Verification:**

Simulate worker unavailability and a recoverable task failure. Confirm that the failure is observable and that recovery does not produce duplicate business records or notifications.

**Note:** A numerical task-completion time and retry limit have not been specified in the requirements. These should be agreed upon after the team defines the notification and reporting service expectations.

---

## 5. Security Scenarios

Security protects the confidentiality, integrity, authenticity, and accountability of system information.

The main requirement is NFR-06.

### QA-SEC-01: Unauthorised Access to Protected Records

**Related requirement:** NFR-06

| Scenario Element | Description                                                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An unauthenticated or authenticated user attempting an unauthorised action.                                                                                               |
| Stimulus         | The user attempts to access a protected resource or perform an operation outside their assigned role or ownership permissions.                                            |
| Environment      | Normal operation, including attempts to access another student's records, another company's applications, or restricted administrative functions.                         |
| Artifact         | Authentication component, authorisation component, API endpoints, and protected database records.                                                                         |
| Response         | The API rejects the request without disclosing protected information. Unauthenticated requests receive HTTP 401; authenticated users without permission receive HTTP 403. |
| Response Measure | All defined role-and-resource permission test cases must produce the expected allow/deny result. No unauthorised test case may retrieve or modify protected data.         |

**Architectural implications:**

- Enforce server-side authorisation.
- Apply role-based access control.
- Validate resource ownership.
- Deny access by default where permission is not established.
- Centralise reusable authorisation policies.
- Protect API endpoints and document retrieval operations.
- Maintain audit information for sensitive business decisions.
- Avoid relying on frontend restrictions as security controls.

**Important role boundaries:**

- Only the University Supervisor confirms or rejects company registrations.
- Only the Company Representative performs company-side application decisions, interview scheduling, interview outcome recording, and formal placement.
- The University Administrator has read-only access to submitted reports.
- Students must not access another student's private applications or logbook records.
- Company Representatives must not access another company's private records.

**Verification:**

Create automated integration tests covering the role-permission matrix and resource ownership checks. Test both allowed and forbidden operations.

### QA-SEC-02: Protection of Passwords and Authentication Information

**Related requirement:** NFR-06

| Scenario Element | Description                                                                                                                                                                 |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An unauthorised individual attempting to obtain authentication information, or a user submitting credentials.                                                               |
| Stimulus         | The system receives login credentials or stores authentication information.                                                                                                 |
| Environment      | Normal account registration, authentication, database storage, and application logging.                                                                                     |
| Artifact         | Authentication component, database, configuration, and logging infrastructure.                                                                                              |
| Response         | Passwords are processed using an approved adaptive password-hashing algorithm. Authentication secrets are not exposed through responses, logs, or unauthorised data access. |
| Response Measure | Stored passwords must not be plaintext; the configured password-hashing algorithm must be verified; automated security checks must detect prohibited secret exposure.       |

**Architectural implications:**

- Use an approved adaptive hashing algorithm such as Argon2 or bcrypt.
- Never store plaintext passwords.
- Keep secrets outside source control.
- Restrict access to authentication data.
- Avoid logging credentials, tokens, or passwords.
- Use secure transport for authentication requests.
- Apply secure session or token handling.

**Verification:**

Inspect authentication storage and application logs. Run automated secret scanning and relevant security tests.

### QA-SEC-03: Secure Document Access

**Related requirements:** NFR-06 and FR-DOC-003

| Scenario Element | Description                                                                                                                                                      |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An authenticated user attempting to access an uploaded document.                                                                                                 |
| Stimulus         | The user requests a document associated with a record they are not authorised to access.                                                                         |
| Environment      | Normal portal operation with multiple students and company records.                                                                                              |
| Artifact         | Document Management Component, Storage Adapter, authorisation component, and document storage.                                                                   |
| Response         | The system verifies the user's permissions before returning the file or generating access to it. Unauthorised requests are denied without exposing the document. |
| Response Measure | All unauthorised document-access test cases must be denied, and no protected file contents or unrestricted storage references may be disclosed.                  |

**Architectural implications:**

- Store document metadata separately from file contents.
- Validate document ownership and permissions before retrieval.
- Avoid public document-storage access.
- Validate permitted file types and file sizes.
- Use controlled download mechanisms.
- Protect storage credentials.
- Keep sensitive file information out of application logs.

**Verification:**

Test document upload and retrieval with authorised and unauthorised accounts. Confirm that unauthorised requests cannot retrieve file contents.

---

## 6. Usability Scenarios

Usability concerns how effectively and efficiently users can interact with the portal and complete their tasks.

The current six NFRs do not define numerical usability targets. Therefore, the following targets are proposed for team review rather than treated as existing approved requirements.

### QA-USA-01: Successful Completion of Core User Workflows

**Related requirements:** Functional requirements and user stories across the portal.

| Scenario Element | Description                                                                                                                                                                        |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student, Company Representative, University Supervisor, or University Administrator.                                                                                               |
| Stimulus         | The user attempts to complete a core workflow using the portal interface.                                                                                                          |
| Environment      | Usability testing with representative users using the supported browser environment.                                                                                               |
| Artifact         | React frontend, navigation, forms, dashboards, and workflow status displays.                                                                                                       |
| Response         | The interface presents clear actions, understandable feedback, validation messages, and visible workflow statuses that allow the user to complete the intended task.               |
| Response Measure | Proposed target: at least 90% of representative test participants complete their assigned core tasks without assistance. Critical workflow errors should be recorded and reviewed. |

**Architectural implications:**

- Provide role-specific dashboards.
- Use consistent navigation and terminology.
- Provide clear form labels and validation feedback.
- Show application, interview, and placement statuses separately.
- Confirm important actions before irreversible operations.
- Provide clear error messages and recovery guidance.
- Avoid exposing actions that are irrelevant to the user's role.

**Verification:**

Conduct usability testing with representative users from the four roles. Record task completion, errors, assistance required, and user feedback.

### QA-USA-02: Accessible Navigation and Form Interaction

**Related quality consideration:** Web accessibility and inclusive usability.

| Scenario Element | Description                                                                                                                                              |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A user navigating with a keyboard or assistive technology.                                                                                               |
| Stimulus         | The user attempts to navigate the portal, complete forms, and operate interactive controls without relying solely on a mouse.                            |
| Environment      | Supported browsers with keyboard-only navigation and relevant assistive technologies.                                                                    |
| Artifact         | Frontend components, form controls, navigation, labels, focus management, and error messages.                                                            |
| Response         | The interface exposes meaningful labels, logical focus order, keyboard-operable controls, and understandable validation feedback.                        |
| Response Measure | Proposed target: all critical workflows are keyboard-operable, and the team conducts an accessibility review against WCAG 2.2 Level AA success criteria. |

**Architectural implications:**

- Use semantic HTML elements.
- Provide accessible labels for controls.
- Maintain visible keyboard focus.
- Ensure forms expose validation errors clearly.
- Provide meaningful text alternatives where required.
- Avoid controls that depend exclusively on mouse interaction.
- Test important workflows using keyboard navigation and assistive technologies.

**Verification:**

Perform a manual keyboard-accessibility review and automated accessibility checks. Evaluate applicable WCAG 2.2 Level AA criteria.

**Note:** This is a proposed accessibility target. It is not an existing numerical usability NFR in the requirements document.

---

## 7. Maintainability Scenarios

Maintainability concerns how easily developers can understand, modify, test, and extend the application.

The primary requirement is NFR-05.

### QA-MAINT-01: Modification of an Existing Functional Module

**Related requirement:** NFR-05
**Related architecture:** ADR-001 and M2-03

| Scenario Element | Description                                                                                                                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A developer assigned to modify an existing portal feature.                                                                                                                                    |
| Stimulus         | A change is requested in one functional area, such as opportunity management or application processing.                                                                                       |
| Environment      | Normal development using the modular monolith architecture and the team's GitHub pull-request workflow.                                                                                       |
| Artifact         | Relevant application module, shared interfaces, automated tests, and CI pipeline.                                                                                                             |
| Response         | The developer can identify the responsible module, implement the change, run relevant tests, and submit the change without unnecessary modifications to unrelated modules.                    |
| Response Measure | Proposed target: a change confined to one functional module should not require changes to unrelated modules unless a documented dependency exists. All relevant tests must pass before merge. |

**Architectural implications:**

- Maintain clear module boundaries.
- Separate API routes, business logic, and persistence.
- Avoid circular dependencies.
- Use consistent naming and coding standards.
- Maintain reusable interfaces.
- Document significant architectural changes.
- Require code review for integration into `develop`.

**Verification:**

Review a sample feature change and inspect its pull request, modified files, module dependencies, and automated test results.

### QA-MAINT-02: Detection of Code Regressions

**Related requirement:** NFR-05

| Scenario Element | Description                                                                                                                                                             |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A developer submitting a code change.                                                                                                                                   |
| Stimulus         | A pull request introduces a modification that may affect existing behaviour.                                                                                            |
| Environment      | Automated GitHub Actions CI execution.                                                                                                                                  |
| Artifact         | Automated tests, coverage reporting, linting, and code-quality checks.                                                                                                  |
| Response         | The CI pipeline executes the required quality checks and identifies failing tests, unacceptable coverage, or configured quality violations before the change is merged. |
| Response Measure | Domain-code branch coverage must be at least 70%. Required CI checks must pass before merge under the team's agreed review process.                                     |

**Architectural implications:**

- Organise code for testability.
- Use unit and integration tests.
- Maintain a consistent testing structure.
- Configure automated coverage reporting.
- Integrate linting and formatting checks.
- Use CI quality gates.
- Keep testable business logic separate from framework-specific request handling.

**Verification:**

Submit a test change that causes a controlled failure and confirm that CI reports the failure. Inspect the branch coverage report to verify the 70% threshold.

### QA-MAINT-03: Health Monitoring and Diagnosis

**Related requirement:** NFR-05

| Scenario Element | Description                                                                                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Source           | Monitoring service or system operator.                                                                                                                                                           |
| Stimulus         | A monitoring check requests the application's health status, or an application error occurs.                                                                                                     |
| Environment      | Running staging or production environment.                                                                                                                                                       |
| Artifact         | FastAPI health endpoint, application logging, and critical dependency checks.                                                                                                                    |
| Response         | The application exposes its health status and records relevant operational errors in structured logs without exposing sensitive information.                                                     |
| Response Measure | `/health` returns HTTP 200 when the application is healthy. Application errors are recorded in structured logs, and logs do not expose passwords, tokens, or unnecessary personal information. |

**Architectural implications:**

- Provide a health endpoint.
- Use structured application logging.
- Separate liveness and readiness checks where appropriate.
- Avoid logging sensitive information.
- Monitor critical application dependencies.
- Document health-check interpretation and operational response.

**Verification:**

Test the health endpoint under healthy and dependency-failure conditions. Inspect structured logs for required information and sensitive-data leakage.

---

## 8. Scalability Scenarios

Scalability concerns the system's ability to handle increased demand without unacceptable performance degradation.

The primary requirement is NFR-03.

### QA-SCALE-01: Peak Concurrent Application Period

**Related requirement:** NFR-03

| Scenario Element | Description                                                                                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Students, Company Representatives, and other portal users.                                                                                                                 |
| Stimulus         | A large number of users access the portal simultaneously during a major internship opportunity publication or application period.                                          |
| Environment      | Peak-load test with up to 500 concurrent virtual users using representative application data.                                                                              |
| Artifact         | React frontend, FastAPI API, PostgreSQL database, and supporting infrastructure.                                                                                           |
| Response         | The system continues processing valid requests without crashing or unacceptable resource exhaustion.                                                                       |
| Response Measure | The system must support a test load of up to 500 concurrent virtual users while application-server CPU utilisation remains below 70% during the defined steady-state test. |

**Architectural implications:**

- Keep the API application stateless where practical.
- Use appropriate database connection management.
- Optimise database queries and indexes.
- Use pagination for large datasets.
- Apply caching where justified.
- Avoid unnecessary synchronous operations.
- Use background processing for suitable long-running tasks.
- Monitor CPU, memory, database connections, and request errors.
- Evaluate horizontal scaling where deployment infrastructure supports it.

**Verification:**

Use k6 to ramp up to 500 virtual users. Record CPU, memory, p95 response time, error rate, and database performance.

**Important distinction:**

NFR-01 defines response-time targets under up to 100 concurrent virtual users. NFR-03 defines capacity and CPU targets at up to 500 concurrent virtual users. The team must not assume that the 100-user response-time targets are automatically guaranteed at 500 users.

### QA-SCALE-02: Document Upload Capacity

**Related requirement:** NFR-03 and FR-DOC-002

| Scenario Element | Description                                                                                                                                                                                                           |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student or Company Representative.                                                                                                                                                                                    |
| Stimulus         | The user uploads a permitted document, such as a CV, with a file size approaching the defined maximum.                                                                                                                |
| Environment      | Normal operation with concurrent portal usage.                                                                                                                                                                        |
| Artifact         | Document Management Component, API upload handling, and document storage.                                                                                                                                             |
| Response         | The system validates the file, processes the upload, stores the document, and associates it with the correct authorised record.                                                                                       |
| Response Measure | Proposed requirement target: files up to 5 MB per upload must be accepted when their file type and access rules are valid. Files exceeding the approved size limit must be rejected with a clear validation response. |

**Architectural implications:**

- Configure upload-size limits.
- Validate file types and content where appropriate.
- Avoid storing large file contents directly as database blobs.
- Store document metadata in PostgreSQL.
- Use a document-storage abstraction.
- Enforce access controls for upload and retrieval.
- Handle storage failures safely.

**Verification:**

Test uploads at the approved maximum size, below the maximum, and above the maximum. Confirm correct validation, storage, record association, and access control.

**Note:** The 5 MB limit is listed as a proposed target in NFR-03 and remains subject to policy confirmation.

---

## 9. Summary of Scenario Acceptance Targets

The following table consolidates the measurable response criteria.

| ID          | Quality Attribute | Acceptance Target                                                                                              | Source                     |
| ----------- | ----------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------- |
| QA-PERF-01  | Performance       | p95 ≤ 500 ms for standard read endpoints under up to 100 concurrent virtual users                             | NFR-01                     |
| QA-PERF-02  | Performance       | p95 ≤ 1,000 ms for complex report/dashboard queries under up to 100 concurrent virtual users                  | NFR-01                     |
| QA-REL-01   | Availability      | ≥ 99.5% monthly availability during 08:00–18:00 GMT, Monday–Friday                                          | NFR-02                     |
| QA-REL-02   | Recoverability    | Daily backups; RPO ≤ 24 hours; RTO ≤ 2 hours                                                                 | NFR-04                     |
| QA-REL-03   | Reliability       | Task failures observable; configured retries applied; no duplicate business effects                            | Proposed scenario criteria |
| QA-SEC-01   | Security          | All defined role/resource permission tests return expected allow/deny results; no unauthorised data disclosure | NFR-06                     |
| QA-SEC-02   | Security          | No plaintext password storage or prohibited secret exposure                                                    | NFR-06                     |
| QA-SEC-03   | Security          | All unauthorised document-access tests are denied                                                              | NFR-06 / FR-DOC-003        |
| QA-USA-01   | Usability         | ≥ 90% proposed core-task completion without assistance                                                        | Proposed target            |
| QA-USA-02   | Usability         | Critical workflows keyboard-operable; review against WCAG 2.2 AA                                               | Proposed target            |
| QA-MAINT-01 | Maintainability   | Changes remain within responsible modules unless documented dependencies exist                                 | Proposed scenario criteria |
| QA-MAINT-02 | Maintainability   | Domain-code branch coverage ≥ 70%; required CI checks pass                                                    | NFR-05                     |
| QA-MAINT-03 | Maintainability   | Healthy `/health` returns HTTP 200; structured logs exclude sensitive information                            | NFR-05                     |
| QA-SCALE-01 | Scalability       | Up to 500 concurrent virtual users; CPU below 70% during steady-state test                                     | NFR-03                     |
| QA-SCALE-02 | Scalability       | Uploads up to 5 MB accepted when permitted; oversized files rejected                                           | NFR-03                     |

---

## 10. Architectural Implications Across the System

The scenarios produce the following architectural considerations.

| Architectural Area    | Required Considerations                                                                 | Related Scenarios                 |
| --------------------- | --------------------------------------------------------------------------------------- | --------------------------------- |
| API design            | Efficient endpoints, request validation, pagination, consistent error handling          | QA-PERF-01, QA-PERF-02            |
| Database              | Indexing, query optimisation, transactions, connection management, backup procedures    | QA-PERF-01, QA-PERF-02, QA-REL-02 |
| Authentication        | Secure password hashing and authentication handling                                     | QA-SEC-02                         |
| Authorisation         | Server-side role and resource ownership enforcement                                     | QA-SEC-01, QA-SEC-03              |
| Frontend              | Clear navigation, form feedback, keyboard accessibility, understandable status displays | QA-USA-01, QA-USA-02              |
| Modular monolith      | Clear component responsibilities, low coupling, testable module boundaries              | QA-MAINT-01                       |
| CI/CD                 | Automated tests, coverage gates, linting, and quality checks                            | QA-MAINT-02                       |
| Monitoring            | Health endpoints, structured logs, service monitoring                                   | QA-REL-01, QA-MAINT-03            |
| Background processing | Separate worker, retry handling, task monitoring, idempotency                           | QA-REL-03                         |
| Document storage      | File validation, protected storage, metadata separation                                 | QA-SEC-03, QA-SCALE-02            |
| Deployment            | Resource monitoring and deployment capacity evaluation                                  | QA-REL-01, QA-SCALE-01            |

---

## 11. Consistency with Non-Functional Requirements

The scenarios have been mapped to the six NFRs in the requirements document.

| NFR    | Requirement Area                           | Related Scenarios                     | Consistency                                                                                     |
| ------ | ------------------------------------------ | ------------------------------------- | ----------------------------------------------------------------------------------------------- |
| NFR-01 | Performance efficiency — response time    | QA-PERF-01, QA-PERF-02                | Retains the existing 500 ms and 1,000 ms p95 targets and 100-user test condition.               |
| NFR-02 | Reliability — availability                | QA-REL-01                             | Retains the 99.5% monthly availability target and operating window.                             |
| NFR-03 | Performance efficiency — capacity         | QA-SCALE-01, QA-SCALE-02              | Retains the 500-user, 70% CPU, and proposed 5 MB upload targets.                                |
| NFR-04 | Reliability — backup and recovery         | QA-REL-02                             | Retains daily backups, RPO ≤ 24 hours, and RTO ≤ 2 hours.                                     |
| NFR-05 | Maintainability and operational monitoring | QA-MAINT-01, QA-MAINT-02, QA-MAINT-03 | Retains the health endpoint, structured logging, and 70% branch-coverage target.                |
| NFR-06 | Security                                   | QA-SEC-01, QA-SEC-02, QA-SEC-03       | Retains role-based access, HTTP 401/403, adaptive password hashing, and secure document access. |

### 11.1 Additional Proposed Quality Targets

The current requirements document does not provide numerical acceptance targets for every quality attribute.

The following additions are therefore proposed for team review:

- Core-task completion target of at least 90%.
- Keyboard operability for critical workflows.
- Review against WCAG 2.2 Level AA.
- Explicit task failure visibility and retry behaviour.
- Permission-matrix test coverage.
- Defined module-change and testability expectations.

These additions should be incorporated into the requirements document only after team and stakeholder agreement.

---

## 12. Risks and Open Questions

The scenarios identify the following matters requiring further clarification.

| ID     | Open Question / Risk                                                                           | Required Action                                                      |
| ------ | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| QA-R01 | Can the selected hosting environment support 500 concurrent users while keeping CPU below 70%? | Validate using deployment capacity estimates and load tests.         |
| QA-R02 | Is 99.5% availability achievable with the selected hosting and deployment arrangement?         | Confirm hosting capabilities, monitoring, and recovery arrangements. |
| QA-R03 | Is the 5 MB document upload limit an approved policy?                                          | Confirm with stakeholders.                                           |
| QA-R04 | What is the expected maximum time for notification delivery?                                   | Define a notification service expectation.                           |
| QA-R05 | What retry limits and recovery rules should apply to Celery tasks?                             | Agree and document task-processing policies.                         |
| QA-R06 | Which accessibility requirements will be included in the formal acceptance criteria?           | Review WCAG 2.2 and validate with representative users.              |
| QA-R07 | Which usability tasks should be included in user testing?                                      | Define role-specific test tasks.                                     |
| QA-R08 | What is the expected report-generation workload?                                               | Identify report types, data volumes, and processing expectations.    |
| QA-R09 | What backup retention period and backup storage arrangements are required?                     | Confirm operational and privacy requirements.                        |
| QA-R10 | Which logging and monitoring tools will be used in staging and production?                     | Agree on monitoring and operational tooling.                         |

---

## 13. Verification Strategy

The quality scenarios should be verified through a combination of automated and manual evaluation.

| Verification Method          | Purpose                                                     | Relevant Scenarios                  |
| ---------------------------- | ----------------------------------------------------------- | ----------------------------------- |
| k6 load testing              | Measure response times, throughput, and capacity            | QA-PERF-01, QA-PERF-02, QA-SCALE-01 |
| Database restoration drill   | Verify backup integrity and recovery objectives             | QA-REL-02                           |
| Availability monitoring      | Measure service availability during core hours              | QA-REL-01                           |
| Failure simulation           | Verify background task recovery behaviour                   | QA-REL-03                           |
| Role-based integration tests | Verify access permissions and resource ownership            | QA-SEC-01                           |
| Security scanning            | Detect dependency, code, and secret-related security issues | QA-SEC-02                           |
| Document access tests        | Verify upload and retrieval restrictions                    | QA-SEC-03, QA-SCALE-02              |
| Usability testing            | Measure task completion and identify interaction problems   | QA-USA-01                           |
| Accessibility testing        | Evaluate keyboard operation and WCAG criteria               | QA-USA-02                           |
| Code coverage and CI checks  | Verify testability and regression protection                | QA-MAINT-01, QA-MAINT-02            |
| Health and log inspection    | Verify monitoring and error visibility                      | QA-MAINT-03                         |

Verification results should be recorded as evidence rather than assumed from architectural design alone.

---

## 14. References

### Project Sources

1. `docs/requirements.md` — Version 2.0, revised draft, particularly Section 6: Non-Functional Requirements.
2. `docs/architecture/c4-level-2.md` — Container Architecture.
3. `docs/architecture/c4-level-3.md` — Component Architecture.
4. `docs/adr/ADR-001-modular-monolith-architecture.md`.
5. `docs/adr/ADR-002-fastapi-python-backend.md`.
6. `docs/adr/ADR-003-celery-redis-background-processing.md`.

### External Research Sources

1. Carnegie Mellon University Software Engineering Institute — Quality Attribute Scenarios and architecture analysis.https://www.sei.cmu.edu/
2. Google Site Reliability Engineering — Availability Table.https://sre.google/sre-book/availability-table/
3. OWASP Cheat Sheet Series — Authorization Testing Automation.https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Testing_Automation_Cheat_Sheet.html
4. OWASP Cheat Sheet Series — Authorization.https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
5. World Wide Web Consortium — Web Content Accessibility Guidelines (WCAG) 2.2.https://www.w3.org/TR/wcag/
6. Google Site Reliability Engineering — Error Budget Policy for Service Reliability.
   https://sre.google/workbook/error-budget-policy/

---

## 15. Conclusion

This document identifies six important quality attributes for the Internship and Industrial Attachment Management Portal and translates them into measurable architecture scenarios.

The scenarios preserve the existing non-functional requirement targets and introduce additional proposed criteria where the current requirements document does not define measurable expectations.

The scenarios provide a basis for evaluating architecture decisions, guiding implementation, planning testing activities, and assessing whether the deployed portal satisfies its expected quality characteristics.

The document remains subject to team review and validation, particularly for proposed usability targets, deployment capacity, accessibility expectations, and background-task recovery policies.

---

## 16. Review and Acceptance Checklist

- [ ] Performance efficiency scenarios are defined and measurable.
- [ ] Reliability and availability scenarios are defined.
- [ ] Backup and recovery targets are included.
- [ ] Security scenarios reflect the four confirmed user roles.
- [ ] Resource ownership and document access restrictions are addressed.
- [ ] Usability scenarios cover core workflow completion.
- [ ] Accessibility is considered.
- [ ] Maintainability scenarios address modularity, testing, and monitoring.
- [ ] Scalability scenarios address 500 concurrent users and document uploads.
- [ ] Each scenario contains source, stimulus, environment, artifact, response, and response measure.
- [ ] Architectural implications are documented.
- [ ] Existing NFR targets have not been silently changed.
- [ ] Additional proposed targets are clearly identified.
- [ ] Scenarios are reviewed by the team.
- [ ] The document is committed to `docs/architecture/quality-attribute-scenarios.md`.
# Quality Attribute Scenarios — Internship and Industrial Attachment Portal

| Document Information | Details                                                                                                           |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Issue                | #26 — M2-05: Identify and Develop Quality-Attribute Scenarios                                                    |
| Milestone            | M2 — Architecture                                                                                                |
| Version              | 1.0                                                                                                               |
| Status               | Draft — Pending Team Review                                                                                      |
| Date                 | 28 November 2026                                                                                                  |
| Related Documents    | `docs/requirements.md`, `docs/architecture/c4-level-2.md`, `docs/architecture/c4-level-3.md`, `docs/adr/` |

---

## 1. Introduction

### 1.1 Purpose

This document identifies the most important quality attributes of the Internship and Industrial Attachment Management Portal and translates them into measurable architecture scenarios.

Quality attributes describe how well a system performs its required functions under particular conditions. They influence architectural decisions involving performance, reliability, security, usability, maintainability, and scalability.

The purpose of this document is to establish realistic situations that could challenge the portal and define how the system should respond.

Each scenario specifies:

1. **Source:** The person, system, or event that generates the stimulus.
2. **Stimulus:** The event or condition that challenges the system.
3. **Environment:** The conditions under which the stimulus occurs.
4. **Artifact:** The system component or area affected.
5. **Response:** The expected system behaviour.
6. **Response Measure:** The measurable criteria used to evaluate the response.

The scenarios will guide architectural design, implementation, testing, and quality evaluation.

### 1.2 Scope

The scenarios cover the following quality attributes:

- Performance efficiency.
- Reliability and availability.
- Security.
- Usability.
- Maintainability.
- Scalability.

They are based primarily on the six non-functional requirements in `docs/requirements.md`.

Where an additional measurable target is proposed because the requirements document does not define one, it is explicitly labelled as a proposed target requiring team validation.

### 1.3 Architectural Context

The portal uses the following agreed technology direction:

| Layer                    | Technology                            |
| ------------------------ | ------------------------------------- |
| Frontend                 | React, Vite, TypeScript, Tailwind CSS |
| Backend                  | FastAPI, Python 3.11+                 |
| Primary database         | PostgreSQL                            |
| Background processing    | Celery                                |
| Message broker and cache | Redis                                 |
| Containerisation         | Docker and Docker Compose             |
| CI/CD                    | GitHub Actions                        |

The backend follows a modular monolith architecture. Its functional components include authentication, user management, company registration, opportunities, applications, interviews, placements, logbooks, reporting, documents, and notifications.

The architecture uses PostgreSQL as the authoritative business-data store. Redis supports background-job brokering and caching where appropriate.

---

## 2. Quality Attribute Prioritisation

The following attributes have been selected based on the portal's business workflows, operational requirements, security boundaries, and expected usage.

| Quality Attribute            | Priority | Reason                                                                                                                         |
| ---------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Security                     | Critical | The portal handles personal, academic, company, application, and placement information.                                        |
| Reliability and Availability | Critical | Users must be able to access important workflows during university operating hours, and persisted records must be recoverable. |
| Performance Efficiency       | High     | Students and company representatives need responsive access to opportunities, applications, and reports.                       |
| Scalability                  | High     | The portal must support increased usage during peak internship application periods.                                            |
| Maintainability              | High     | The team must be able to modify, test, and extend the application without introducing unnecessary regressions.                 |
| Usability                    | High     | Students and university/company users must be able to complete workflows accurately and understand their current status.       |

Priorities are qualitative design priorities, not measured system results.

---

## 3. Performance Efficiency Scenarios

Performance efficiency concerns the response time and resource utilisation of the system when processing requests.

The main performance requirements are defined in NFR-01 and NFR-03.

### QA-PERF-01: Opportunity Catalogue Response Time

**Related requirement:** NFR-01

| Scenario Element | Description                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Source           | Student                                                                                                                  |
| Stimulus         | The student searches or browses published internship opportunities.                                                      |
| Environment      | Normal operating conditions with up to 100 concurrent virtual users and representative opportunity records.              |
| Artifact         | React frontend, FastAPI API, opportunity module, and PostgreSQL database.                                                |
| Response         | The system retrieves matching published opportunities and returns the results without unnecessary delay.                 |
| Response Measure | The 95th percentile (p95) response time for standard read endpoints must be ≤ 500 ms under the defined test conditions. |

**Architectural implications:**

- Implement database indexes for frequently queried opportunity fields.
- Use pagination for opportunity catalogue results.
- Avoid retrieving unnecessary fields.
- Optimise database queries.
- Use caching where it provides measurable benefit.
- Keep request-processing logic efficient.
- Measure response-time percentiles during load testing.

**Verification:**

Use k6 to simulate up to 100 concurrent virtual users. Record p50, p95, p99 response times and error rates.

### QA-PERF-02: Complex Report and Dashboard Queries

**Related requirement:** NFR-01

| Scenario Element | Description                                                                                                       |
| ---------------- | ----------------------------------------------------------------------------------------------------------------- |
| Source           | University Supervisor                                                                                             |
| Stimulus         | The supervisor requests a report or dashboard containing aggregated portal information.                           |
| Environment      | Normal operating conditions with representative historical records and up to 100 concurrent virtual users.        |
| Artifact         | Reporting component, API application, and PostgreSQL database.                                                    |
| Response         | The system retrieves and processes the required information and returns the report or dashboard results.          |
| Response Measure | The p95 response time for complex report/dashboard queries must be ≤ 1,000 ms under the defined test conditions. |

**Architectural implications:**

- Optimise aggregation queries.
- Use appropriate database indexes.
- Avoid unnecessary repeated database queries.
- Retrieve only the information needed for the requested report.
- Consider asynchronous report generation when a report is too expensive to produce within a normal request.
- Use pagination or filtering for large result sets.

**Verification:**

Execute representative dashboard and reporting queries under the defined 100-user load test. Measure p95 response time and database resource utilisation.

---

## 4. Reliability and Availability Scenarios

Reliability concerns the ability of the system to operate correctly and recover from failures.

Availability concerns whether the system remains accessible when users need it.

The main requirements are NFR-02 and NFR-04.

### QA-REL-01: Portal Availability During University Operating Hours

**Related requirement:** NFR-02

| Scenario Element | Description                                                                                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student, Company Representative, University Supervisor, or University Administrator                                                                                             |
| Stimulus         | A user attempts to access a portal function during university operating hours.                                                                                                  |
| Environment      | Normal production or staging operation during 08:00–18:00 GMT, Monday–Friday.                                                                                                 |
| Artifact         | Web application, API application, database connectivity, and supporting infrastructure.                                                                                         |
| Response         | The portal remains accessible and responds to valid requests. Service failures are detected and recorded.                                                                       |
| Response Measure | Monthly availability must be at least 99.5% during the defined operating hours, excluding separately documented planned maintenance according to the agreed measurement policy. |

**Architectural implications:**

- Expose a health endpoint.
- Monitor service availability.
- Separate health monitoring from normal business operations.
- Use controlled application error handling.
- Configure appropriate service restart and recovery behaviour.
- Monitor database connectivity and other critical dependencies.
- Document deployment and recovery procedures.
- Avoid unnecessary single points of failure where deployment capacity permits.

**Verification:**

Monitor `/health` at five-minute intervals and calculate monthly availability during the defined operating window.

The 99.5% target is a proposed service objective, not a guarantee provided by the hosting provider.

### QA-REL-02: Database Backup and Recovery

**Related requirement:** NFR-04

| Scenario Element | Description                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------------- |
| Source           | Database failure, infrastructure failure, or authorised recovery administrator.                           |
| Stimulus         | The primary database becomes unavailable or persisted data must be restored after a failure.              |
| Environment      | The deployed system experiences a failure requiring database restoration.                                 |
| Artifact         | PostgreSQL database, backup storage, and recovery procedures.                                             |
| Response         | The system restores the latest valid protected backup and resumes normal operation after recovery checks. |
| Response Measure | Database backups must occur at least every 24 hours; RPO must be ≤ 24 hours; RTO must be ≤ 2 hours.     |

**Architectural implications:**

- Configure automated database backups.
- Store backups separately from the primary database.
- Restrict access to backup files.
- Document database restoration procedures.
- Verify backup integrity.
- Conduct restoration drills in a non-production environment.
- Monitor backup completion and failures.

**Verification:**

Perform a database restoration drill. Record the backup timestamp, restored data point, recovery start time, recovery completion time, and validation results.

The restoration test must demonstrate compliance with the proposed RPO and RTO targets.

### QA-REL-03: Background Task Failure

**Related architecture:** ADR-003 — Celery and Redis

| Scenario Element | Description                                                                                                                                                                      |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Celery worker or Redis broker failure.                                                                                                                                           |
| Stimulus         | A notification or report-generation task cannot be processed because the worker or broker becomes temporarily unavailable.                                                       |
| Environment      | The API application is running, but background-processing infrastructure is experiencing a failure.                                                                              |
| Artifact         | Notification component, Background Job Adapter, Redis broker, and Celery worker.                                                                                                 |
| Response         | The application records the task-dispatch or processing failure, applies the configured recovery/retry strategy, and avoids silently treating an uncompleted task as successful. |
| Response Measure | Failed tasks must be observable through logs or task monitoring; configured retries must be applied; repeated execution must not create duplicate business effects.              |

**Architectural implications:**

- Separate background task execution from API request processing.
- Configure task retry policies.
- Monitor worker availability and queue health.
- Design retryable tasks to be idempotent.
- Keep authoritative business records in PostgreSQL.
- Record task failures and outcomes.
- Define a recovery procedure for tasks that cannot be completed.

**Verification:**

Simulate worker unavailability and a recoverable task failure. Confirm that the failure is observable and that recovery does not produce duplicate business records or notifications.

**Note:** A numerical task-completion time and retry limit have not been specified in the requirements. These should be agreed upon after the team defines the notification and reporting service expectations.

---

## 5. Security Scenarios

Security protects the confidentiality, integrity, authenticity, and accountability of system information.

The main requirement is NFR-06.

### QA-SEC-01: Unauthorised Access to Protected Records

**Related requirement:** NFR-06

| Scenario Element | Description                                                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An unauthenticated or authenticated user attempting an unauthorised action.                                                                                               |
| Stimulus         | The user attempts to access a protected resource or perform an operation outside their assigned role or ownership permissions.                                            |
| Environment      | Normal operation, including attempts to access another student's records, another company's applications, or restricted administrative functions.                         |
| Artifact         | Authentication component, authorisation component, API endpoints, and protected database records.                                                                         |
| Response         | The API rejects the request without disclosing protected information. Unauthenticated requests receive HTTP 401; authenticated users without permission receive HTTP 403. |
| Response Measure | All defined role-and-resource permission test cases must produce the expected allow/deny result. No unauthorised test case may retrieve or modify protected data.         |

**Architectural implications:**

- Enforce server-side authorisation.
- Apply role-based access control.
- Validate resource ownership.
- Deny access by default where permission is not established.
- Centralise reusable authorisation policies.
- Protect API endpoints and document retrieval operations.
- Maintain audit information for sensitive business decisions.
- Avoid relying on frontend restrictions as security controls.

**Important role boundaries:**

- Only the University Supervisor confirms or rejects company registrations.
- Only the Company Representative performs company-side application decisions, interview scheduling, interview outcome recording, and formal placement.
- The University Administrator has read-only access to submitted reports.
- Students must not access another student's private applications or logbook records.
- Company Representatives must not access another company's private records.

**Verification:**

Create automated integration tests covering the role-permission matrix and resource ownership checks. Test both allowed and forbidden operations.

### QA-SEC-02: Protection of Passwords and Authentication Information

**Related requirement:** NFR-06

| Scenario Element | Description                                                                                                                                                                 |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An unauthorised individual attempting to obtain authentication information, or a user submitting credentials.                                                               |
| Stimulus         | The system receives login credentials or stores authentication information.                                                                                                 |
| Environment      | Normal account registration, authentication, database storage, and application logging.                                                                                     |
| Artifact         | Authentication component, database, configuration, and logging infrastructure.                                                                                              |
| Response         | Passwords are processed using an approved adaptive password-hashing algorithm. Authentication secrets are not exposed through responses, logs, or unauthorised data access. |
| Response Measure | Stored passwords must not be plaintext; the configured password-hashing algorithm must be verified; automated security checks must detect prohibited secret exposure.       |

**Architectural implications:**

- Use an approved adaptive hashing algorithm such as Argon2 or bcrypt.
- Never store plaintext passwords.
- Keep secrets outside source control.
- Restrict access to authentication data.
- Avoid logging credentials, tokens, or passwords.
- Use secure transport for authentication requests.
- Apply secure session or token handling.

**Verification:**

Inspect authentication storage and application logs. Run automated secret scanning and relevant security tests.

### QA-SEC-03: Secure Document Access

**Related requirements:** NFR-06 and FR-DOC-003

| Scenario Element | Description                                                                                                                                                      |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | An authenticated user attempting to access an uploaded document.                                                                                                 |
| Stimulus         | The user requests a document associated with a record they are not authorised to access.                                                                         |
| Environment      | Normal portal operation with multiple students and company records.                                                                                              |
| Artifact         | Document Management Component, Storage Adapter, authorisation component, and document storage.                                                                   |
| Response         | The system verifies the user's permissions before returning the file or generating access to it. Unauthorised requests are denied without exposing the document. |
| Response Measure | All unauthorised document-access test cases must be denied, and no protected file contents or unrestricted storage references may be disclosed.                  |

**Architectural implications:**

- Store document metadata separately from file contents.
- Validate document ownership and permissions before retrieval.
- Avoid public document-storage access.
- Validate permitted file types and file sizes.
- Use controlled download mechanisms.
- Protect storage credentials.
- Keep sensitive file information out of application logs.

**Verification:**

Test document upload and retrieval with authorised and unauthorised accounts. Confirm that unauthorised requests cannot retrieve file contents.

---

## 6. Usability Scenarios

Usability concerns how effectively and efficiently users can interact with the portal and complete their tasks.

The current six NFRs do not define numerical usability targets. Therefore, the following targets are proposed for team review rather than treated as existing approved requirements.

### QA-USA-01: Successful Completion of Core User Workflows

**Related requirements:** Functional requirements and user stories across the portal.

| Scenario Element | Description                                                                                                                                                                        |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student, Company Representative, University Supervisor, or University Administrator.                                                                                               |
| Stimulus         | The user attempts to complete a core workflow using the portal interface.                                                                                                          |
| Environment      | Usability testing with representative users using the supported browser environment.                                                                                               |
| Artifact         | React frontend, navigation, forms, dashboards, and workflow status displays.                                                                                                       |
| Response         | The interface presents clear actions, understandable feedback, validation messages, and visible workflow statuses that allow the user to complete the intended task.               |
| Response Measure | Proposed target: at least 90% of representative test participants complete their assigned core tasks without assistance. Critical workflow errors should be recorded and reviewed. |

**Architectural implications:**

- Provide role-specific dashboards.
- Use consistent navigation and terminology.
- Provide clear form labels and validation feedback.
- Show application, interview, and placement statuses separately.
- Confirm important actions before irreversible operations.
- Provide clear error messages and recovery guidance.
- Avoid exposing actions that are irrelevant to the user's role.

**Verification:**

Conduct usability testing with representative users from the four roles. Record task completion, errors, assistance required, and user feedback.

### QA-USA-02: Accessible Navigation and Form Interaction

**Related quality consideration:** Web accessibility and inclusive usability.

| Scenario Element | Description                                                                                                                                              |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A user navigating with a keyboard or assistive technology.                                                                                               |
| Stimulus         | The user attempts to navigate the portal, complete forms, and operate interactive controls without relying solely on a mouse.                            |
| Environment      | Supported browsers with keyboard-only navigation and relevant assistive technologies.                                                                    |
| Artifact         | Frontend components, form controls, navigation, labels, focus management, and error messages.                                                            |
| Response         | The interface exposes meaningful labels, logical focus order, keyboard-operable controls, and understandable validation feedback.                        |
| Response Measure | Proposed target: all critical workflows are keyboard-operable, and the team conducts an accessibility review against WCAG 2.2 Level AA success criteria. |

**Architectural implications:**

- Use semantic HTML elements.
- Provide accessible labels for controls.
- Maintain visible keyboard focus.
- Ensure forms expose validation errors clearly.
- Provide meaningful text alternatives where required.
- Avoid controls that depend exclusively on mouse interaction.
- Test important workflows using keyboard navigation and assistive technologies.

**Verification:**

Perform a manual keyboard-accessibility review and automated accessibility checks. Evaluate applicable WCAG 2.2 Level AA criteria.

**Note:** This is a proposed accessibility target. It is not an existing numerical usability NFR in the requirements document.

---

## 7. Maintainability Scenarios

Maintainability concerns how easily developers can understand, modify, test, and extend the application.

The primary requirement is NFR-05.

### QA-MAINT-01: Modification of an Existing Functional Module

**Related requirement:** NFR-05
**Related architecture:** ADR-001 and M2-03

| Scenario Element | Description                                                                                                                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A developer assigned to modify an existing portal feature.                                                                                                                                    |
| Stimulus         | A change is requested in one functional area, such as opportunity management or application processing.                                                                                       |
| Environment      | Normal development using the modular monolith architecture and the team's GitHub pull-request workflow.                                                                                       |
| Artifact         | Relevant application module, shared interfaces, automated tests, and CI pipeline.                                                                                                             |
| Response         | The developer can identify the responsible module, implement the change, run relevant tests, and submit the change without unnecessary modifications to unrelated modules.                    |
| Response Measure | Proposed target: a change confined to one functional module should not require changes to unrelated modules unless a documented dependency exists. All relevant tests must pass before merge. |

**Architectural implications:**

- Maintain clear module boundaries.
- Separate API routes, business logic, and persistence.
- Avoid circular dependencies.
- Use consistent naming and coding standards.
- Maintain reusable interfaces.
- Document significant architectural changes.
- Require code review for integration into `develop`.

**Verification:**

Review a sample feature change and inspect its pull request, modified files, module dependencies, and automated test results.

### QA-MAINT-02: Detection of Code Regressions

**Related requirement:** NFR-05

| Scenario Element | Description                                                                                                                                                             |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | A developer submitting a code change.                                                                                                                                   |
| Stimulus         | A pull request introduces a modification that may affect existing behaviour.                                                                                            |
| Environment      | Automated GitHub Actions CI execution.                                                                                                                                  |
| Artifact         | Automated tests, coverage reporting, linting, and code-quality checks.                                                                                                  |
| Response         | The CI pipeline executes the required quality checks and identifies failing tests, unacceptable coverage, or configured quality violations before the change is merged. |
| Response Measure | Domain-code branch coverage must be at least 70%. Required CI checks must pass before merge under the team's agreed review process.                                     |

**Architectural implications:**

- Organise code for testability.
- Use unit and integration tests.
- Maintain a consistent testing structure.
- Configure automated coverage reporting.
- Integrate linting and formatting checks.
- Use CI quality gates.
- Keep testable business logic separate from framework-specific request handling.

**Verification:**

Submit a test change that causes a controlled failure and confirm that CI reports the failure. Inspect the branch coverage report to verify the 70% threshold.

### QA-MAINT-03: Health Monitoring and Diagnosis

**Related requirement:** NFR-05

| Scenario Element | Description                                                                                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Source           | Monitoring service or system operator.                                                                                                                                                           |
| Stimulus         | A monitoring check requests the application's health status, or an application error occurs.                                                                                                     |
| Environment      | Running staging or production environment.                                                                                                                                                       |
| Artifact         | FastAPI health endpoint, application logging, and critical dependency checks.                                                                                                                    |
| Response         | The application exposes its health status and records relevant operational errors in structured logs without exposing sensitive information.                                                     |
| Response Measure | `/health` returns HTTP 200 when the application is healthy. Application errors are recorded in structured logs, and logs do not expose passwords, tokens, or unnecessary personal information. |

**Architectural implications:**

- Provide a health endpoint.
- Use structured application logging.
- Separate liveness and readiness checks where appropriate.
- Avoid logging sensitive information.
- Monitor critical application dependencies.
- Document health-check interpretation and operational response.

**Verification:**

Test the health endpoint under healthy and dependency-failure conditions. Inspect structured logs for required information and sensitive-data leakage.

---

## 8. Scalability Scenarios

Scalability concerns the system's ability to handle increased demand without unacceptable performance degradation.

The primary requirement is NFR-03.

### QA-SCALE-01: Peak Concurrent Application Period

**Related requirement:** NFR-03

| Scenario Element | Description                                                                                                                                                                |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Students, Company Representatives, and other portal users.                                                                                                                 |
| Stimulus         | A large number of users access the portal simultaneously during a major internship opportunity publication or application period.                                          |
| Environment      | Peak-load test with up to 500 concurrent virtual users using representative application data.                                                                              |
| Artifact         | React frontend, FastAPI API, PostgreSQL database, and supporting infrastructure.                                                                                           |
| Response         | The system continues processing valid requests without crashing or unacceptable resource exhaustion.                                                                       |
| Response Measure | The system must support a test load of up to 500 concurrent virtual users while application-server CPU utilisation remains below 70% during the defined steady-state test. |

**Architectural implications:**

- Keep the API application stateless where practical.
- Use appropriate database connection management.
- Optimise database queries and indexes.
- Use pagination for large datasets.
- Apply caching where justified.
- Avoid unnecessary synchronous operations.
- Use background processing for suitable long-running tasks.
- Monitor CPU, memory, database connections, and request errors.
- Evaluate horizontal scaling where deployment infrastructure supports it.

**Verification:**

Use k6 to ramp up to 500 virtual users. Record CPU, memory, p95 response time, error rate, and database performance.

**Important distinction:**

NFR-01 defines response-time targets under up to 100 concurrent virtual users. NFR-03 defines capacity and CPU targets at up to 500 concurrent virtual users. The team must not assume that the 100-user response-time targets are automatically guaranteed at 500 users.

### QA-SCALE-02: Document Upload Capacity

**Related requirement:** NFR-03 and FR-DOC-002

| Scenario Element | Description                                                                                                                                                                                                           |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source           | Student or Company Representative.                                                                                                                                                                                    |
| Stimulus         | The user uploads a permitted document, such as a CV, with a file size approaching the defined maximum.                                                                                                                |
| Environment      | Normal operation with concurrent portal usage.                                                                                                                                                                        |
| Artifact         | Document Management Component, API upload handling, and document storage.                                                                                                                                             |
| Response         | The system validates the file, processes the upload, stores the document, and associates it with the correct authorised record.                                                                                       |
| Response Measure | Proposed requirement target: files up to 5 MB per upload must be accepted when their file type and access rules are valid. Files exceeding the approved size limit must be rejected with a clear validation response. |

**Architectural implications:**

- Configure upload-size limits.
- Validate file types and content where appropriate.
- Avoid storing large file contents directly as database blobs.
- Store document metadata in PostgreSQL.
- Use a document-storage abstraction.
- Enforce access controls for upload and retrieval.
- Handle storage failures safely.

**Verification:**

Test uploads at the approved maximum size, below the maximum, and above the maximum. Confirm correct validation, storage, record association, and access control.

**Note:** The 5 MB limit is listed as a proposed target in NFR-03 and remains subject to policy confirmation.

---

## 9. Summary of Scenario Acceptance Targets

The following table consolidates the measurable response criteria.

| ID          | Quality Attribute | Acceptance Target                                                                                              | Source                     |
| ----------- | ----------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------- |
| QA-PERF-01  | Performance       | p95 ≤ 500 ms for standard read endpoints under up to 100 concurrent virtual users                             | NFR-01                     |
| QA-PERF-02  | Performance       | p95 ≤ 1,000 ms for complex report/dashboard queries under up to 100 concurrent virtual users                  | NFR-01                     |
| QA-REL-01   | Availability      | ≥ 99.5% monthly availability during 08:00–18:00 GMT, Monday–Friday                                          | NFR-02                     |
| QA-REL-02   | Recoverability    | Daily backups; RPO ≤ 24 hours; RTO ≤ 2 hours                                                                 | NFR-04                     |
| QA-REL-03   | Reliability       | Task failures observable; configured retries applied; no duplicate business effects                            | Proposed scenario criteria |
| QA-SEC-01   | Security          | All defined role/resource permission tests return expected allow/deny results; no unauthorised data disclosure | NFR-06                     |
| QA-SEC-02   | Security          | No plaintext password storage or prohibited secret exposure                                                    | NFR-06                     |
| QA-SEC-03   | Security          | All unauthorised document-access tests are denied                                                              | NFR-06 / FR-DOC-003        |
| QA-USA-01   | Usability         | ≥ 90% proposed core-task completion without assistance                                                        | Proposed target            |
| QA-USA-02   | Usability         | Critical workflows keyboard-operable; review against WCAG 2.2 AA                                               | Proposed target            |
| QA-MAINT-01 | Maintainability   | Changes remain within responsible modules unless documented dependencies exist                                 | Proposed scenario criteria |
| QA-MAINT-02 | Maintainability   | Domain-code branch coverage ≥ 70%; required CI checks pass                                                    | NFR-05                     |
| QA-MAINT-03 | Maintainability   | Healthy `/health` returns HTTP 200; structured logs exclude sensitive information                            | NFR-05                     |
| QA-SCALE-01 | Scalability       | Up to 500 concurrent virtual users; CPU below 70% during steady-state test                                     | NFR-03                     |
| QA-SCALE-02 | Scalability       | Uploads up to 5 MB accepted when permitted; oversized files rejected                                           | NFR-03                     |

---

## 10. Architectural Implications Across the System

The scenarios produce the following architectural considerations.

| Architectural Area    | Required Considerations                                                                 | Related Scenarios                 |
| --------------------- | --------------------------------------------------------------------------------------- | --------------------------------- |
| API design            | Efficient endpoints, request validation, pagination, consistent error handling          | QA-PERF-01, QA-PERF-02            |
| Database              | Indexing, query optimisation, transactions, connection management, backup procedures    | QA-PERF-01, QA-PERF-02, QA-REL-02 |
| Authentication        | Secure password hashing and authentication handling                                     | QA-SEC-02                         |
| Authorisation         | Server-side role and resource ownership enforcement                                     | QA-SEC-01, QA-SEC-03              |
| Frontend              | Clear navigation, form feedback, keyboard accessibility, understandable status displays | QA-USA-01, QA-USA-02              |
| Modular monolith      | Clear component responsibilities, low coupling, testable module boundaries              | QA-MAINT-01                       |
| CI/CD                 | Automated tests, coverage gates, linting, and quality checks                            | QA-MAINT-02                       |
| Monitoring            | Health endpoints, structured logs, service monitoring                                   | QA-REL-01, QA-MAINT-03            |
| Background processing | Separate worker, retry handling, task monitoring, idempotency                           | QA-REL-03                         |
| Document storage      | File validation, protected storage, metadata separation                                 | QA-SEC-03, QA-SCALE-02            |
| Deployment            | Resource monitoring and deployment capacity evaluation                                  | QA-REL-01, QA-SCALE-01            |

---

## 11. Consistency with Non-Functional Requirements

The scenarios have been mapped to the six NFRs in the requirements document.

| NFR    | Requirement Area                           | Related Scenarios                     | Consistency                                                                                     |
| ------ | ------------------------------------------ | ------------------------------------- | ----------------------------------------------------------------------------------------------- |
| NFR-01 | Performance efficiency — response time    | QA-PERF-01, QA-PERF-02                | Retains the existing 500 ms and 1,000 ms p95 targets and 100-user test condition.               |
| NFR-02 | Reliability — availability                | QA-REL-01                             | Retains the 99.5% monthly availability target and operating window.                             |
| NFR-03 | Performance efficiency — capacity         | QA-SCALE-01, QA-SCALE-02              | Retains the 500-user, 70% CPU, and proposed 5 MB upload targets.                                |
| NFR-04 | Reliability — backup and recovery         | QA-REL-02                             | Retains daily backups, RPO ≤ 24 hours, and RTO ≤ 2 hours.                                     |
| NFR-05 | Maintainability and operational monitoring | QA-MAINT-01, QA-MAINT-02, QA-MAINT-03 | Retains the health endpoint, structured logging, and 70% branch-coverage target.                |
| NFR-06 | Security                                   | QA-SEC-01, QA-SEC-02, QA-SEC-03       | Retains role-based access, HTTP 401/403, adaptive password hashing, and secure document access. |

### 11.1 Additional Proposed Quality Targets

The current requirements document does not provide numerical acceptance targets for every quality attribute.

The following additions are therefore proposed for team review:

- Core-task completion target of at least 90%.
- Keyboard operability for critical workflows.
- Review against WCAG 2.2 Level AA.
- Explicit task failure visibility and retry behaviour.
- Permission-matrix test coverage.
- Defined module-change and testability expectations.

These additions should be incorporated into the requirements document only after team and stakeholder agreement.

---

## 12. Risks and Open Questions

The scenarios identify the following matters requiring further clarification.

| ID     | Open Question / Risk                                                                           | Required Action                                                      |
| ------ | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| QA-R01 | Can the selected hosting environment support 500 concurrent users while keeping CPU below 70%? | Validate using deployment capacity estimates and load tests.         |
| QA-R02 | Is 99.5% availability achievable with the selected hosting and deployment arrangement?         | Confirm hosting capabilities, monitoring, and recovery arrangements. |
| QA-R03 | Is the 5 MB document upload limit an approved policy?                                          | Confirm with stakeholders.                                           |
| QA-R04 | What is the expected maximum time for notification delivery?                                   | Define a notification service expectation.                           |
| QA-R05 | What retry limits and recovery rules should apply to Celery tasks?                             | Agree and document task-processing policies.                         |
| QA-R06 | Which accessibility requirements will be included in the formal acceptance criteria?           | Review WCAG 2.2 and validate with representative users.              |
| QA-R07 | Which usability tasks should be included in user testing?                                      | Define role-specific test tasks.                                     |
| QA-R08 | What is the expected report-generation workload?                                               | Identify report types, data volumes, and processing expectations.    |
| QA-R09 | What backup retention period and backup storage arrangements are required?                     | Confirm operational and privacy requirements.                        |
| QA-R10 | Which logging and monitoring tools will be used in staging and production?                     | Agree on monitoring and operational tooling.                         |

---

## 13. Verification Strategy

The quality scenarios should be verified through a combination of automated and manual evaluation.

| Verification Method          | Purpose                                                     | Relevant Scenarios                  |
| ---------------------------- | ----------------------------------------------------------- | ----------------------------------- |
| k6 load testing              | Measure response times, throughput, and capacity            | QA-PERF-01, QA-PERF-02, QA-SCALE-01 |
| Database restoration drill   | Verify backup integrity and recovery objectives             | QA-REL-02                           |
| Availability monitoring      | Measure service availability during core hours              | QA-REL-01                           |
| Failure simulation           | Verify background task recovery behaviour                   | QA-REL-03                           |
| Role-based integration tests | Verify access permissions and resource ownership            | QA-SEC-01                           |
| Security scanning            | Detect dependency, code, and secret-related security issues | QA-SEC-02                           |
| Document access tests        | Verify upload and retrieval restrictions                    | QA-SEC-03, QA-SCALE-02              |
| Usability testing            | Measure task completion and identify interaction problems   | QA-USA-01                           |
| Accessibility testing        | Evaluate keyboard operation and WCAG criteria               | QA-USA-02                           |
| Code coverage and CI checks  | Verify testability and regression protection                | QA-MAINT-01, QA-MAINT-02            |
| Health and log inspection    | Verify monitoring and error visibility                      | QA-MAINT-03                         |

Verification results should be recorded as evidence rather than assumed from architectural design alone.

---

## 14. References

### Project Sources

1. `docs/requirements.md` — Version 2.0, revised draft, particularly Section 6: Non-Functional Requirements.
2. `docs/architecture/c4-level-2.md` — Container Architecture.
3. `docs/architecture/c4-level-3.md` — Component Architecture.
4. `docs/adr/ADR-001-modular-monolith-architecture.md`.
5. `docs/adr/ADR-002-fastapi-python-backend.md`.
6. `docs/adr/ADR-003-celery-redis-background-processing.md`.

### External Research Sources

1. Carnegie Mellon University Software Engineering Institute — Quality Attribute Scenarios and architecture analysis.https://www.sei.cmu.edu/
2. Google Site Reliability Engineering — Availability Table.https://sre.google/sre-book/availability-table/
3. OWASP Cheat Sheet Series — Authorization Testing Automation.https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Testing_Automation_Cheat_Sheet.html
4. OWASP Cheat Sheet Series — Authorization.https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
5. World Wide Web Consortium — Web Content Accessibility Guidelines (WCAG) 2.2.https://www.w3.org/TR/wcag/
6. Google Site Reliability Engineering — Error Budget Policy for Service Reliability.
   https://sre.google/workbook/error-budget-policy/

---

## 15. Conclusion

This document identifies six important quality attributes for the Internship and Industrial Attachment Management Portal and translates them into measurable architecture scenarios.

The scenarios preserve the existing non-functional requirement targets and introduce additional proposed criteria where the current requirements document does not define measurable expectations.

The scenarios provide a basis for evaluating architecture decisions, guiding implementation, planning testing activities, and assessing whether the deployed portal satisfies its expected quality characteristics.

The document remains subject to team review and validation, particularly for proposed usability targets, deployment capacity, accessibility expectations, and background-task recovery policies.

---

## 16. Review and Acceptance Checklist

- [ ] Performance efficiency scenarios are defined and measurable.
- [ ] Reliability and availability scenarios are defined.
- [ ] Backup and recovery targets are included.
- [ ] Security scenarios reflect the four confirmed user roles.
- [ ] Resource ownership and document access restrictions are addressed.
- [ ] Usability scenarios cover core workflow completion.
- [ ] Accessibility is considered.
- [ ] Maintainability scenarios address modularity, testing, and monitoring.
- [ ] Scalability scenarios address 500 concurrent users and document uploads.
- [ ] Each scenario contains source, stimulus, environment, artifact, response, and response measure.
- [ ] Architectural implications are documented.
- [ ] Existing NFR targets have not been silently changed.
- [ ] Additional proposed targets are clearly identified.
- [ ] Scenarios are reviewed by the team.
- [ ] The document is committed to `docs/architecture/quality-attribute-scenarios.md`.
