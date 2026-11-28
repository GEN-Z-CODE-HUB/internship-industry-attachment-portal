
# C4 Level 3 — Component Architecture

| Document Information     | Details                                            |
| ------------------------ | -------------------------------------------------- |
| Issue                    | M2-03 — Design C4 Level 3: Component Architecture |
| Milestone                | M2 — Architecture                                 |
| Version                  | 1.0                                                |
| Status                   | Draft — pending team review                       |
| Architecture style       | Modular monolith                                   |
| Container decomposed     | API Application                                    |
| Backend technology       | FastAPI, Python 3.11+                              |
| Primary database         | PostgreSQL                                         |
| Background processing    | Celery                                             |
| Cache and message broker | Redis                                              |

---

## 1. Purpose

This document presents the C4 Level 3 Component Architecture for the API Application container of the Internship and Industrial Attachment Management Portal.

The purpose is to decompose the API Application into its major logical components, explain their responsibilities, and show how they interact to implement the system's principal business workflows.

The architecture follows a modular monolith approach. The application is organised into distinct functional components within one FastAPI application rather than being divided into independently deployed microservices.

This approach supports maintainability, separation of concerns, testability, and future extensibility while keeping the initial system architecture manageable.

## 2. Scope

This document focuses on the internal structure of the API Application container.

It covers:

- API routing and request handling.
- Authentication and authorisation.
- User and account management.
- Company registration and verification.
- Company and opportunity management.
- Student applications.
- Interview management.
- Formal placement management.
- Student digital logbooks.
- Reporting.
- Document management.
- Notification coordination.
- Data persistence and background-job integration.

The following are outside the scope of this Level 3 decomposition:

- The internal components of the React frontend.
- The internal implementation of the Celery background worker.
- The internal architecture of PostgreSQL and Redis.
- The internal implementation of external email, SMS, identity, or university information systems.

These systems are shown only where they interact with the API Application.

## 3. Architectural Context

The API Application is the central application layer responsible for enforcing business rules, validating requests, controlling access to resources, coordinating workflows, and communicating with the system's data stores and supporting services.

The API is accessed by authenticated users through the React frontend.

The principal user roles are:

1. **Student:** Maintains a student account, views opportunities, submits applications, participates in interviews, views placement information, and manages personal logbook entries.
2. **Company Representative:** Registers a company, manages company information and opportunities, reviews applications, makes application decisions, schedules interviews, records interview outcomes, and formally places successful applicants.
3. **University Supervisor:** Reviews company registrations and confirms or rejects them. The University Supervisor also prepares and submits reports.
4. **University Administrator:** Has read-only access to reports prepared and submitted by the University Supervisor.

The architecture must preserve these role boundaries. In particular, the University Supervisor does not approve student placements, and the University Administrator does not manage company registrations, student applications, interviews, or placements.

## 4. Component Diagram

The following diagram decomposes the API Application into its major logical components and illustrates its relationships with users, the database, and supporting infrastructure.

```mermaid
C4Component
    title C4 Level 3 - API Application Component Diagram

    Person(student, "Student", "Views opportunities, applies, and manages personal logbook entries.")
    Person(companyRep, "Company Representative", "Manages company registration, opportunities, applications, interviews, and formal placements.")
    Person(supervisor, "University Supervisor", "Confirms or rejects company registrations and prepares and submits reports.")
    Person(admin, "University Administrator", "Views reports submitted by the University Supervisor.")

    ContainerDb(postgres, "PostgreSQL", "Relational Database", "Stores authoritative application and business data.")
    Container(redis, "Redis", "Redis", "Supports background-job brokering and caching where required.")
    Container(worker, "Background Worker", "Celery / Python", "Processes asynchronous tasks such as notifications and report-generation jobs.")
    Container(storage, "Document Storage", "Provider TBD", "Stores uploaded documents. Exact provider and integration remain to be confirmed.")

    Container_Boundary(apiBoundary, "API Application - FastAPI / Python 3.11+") {
        Component(api, "API Entry Point", "FastAPI Routers", "Receives HTTP requests, validates request schemas, and routes requests to application components.")
        Component(auth, "Authentication Component", "Authentication Services", "Authenticates users and validates their credentials and access tokens or sessions.")
        Component(access, "Authorisation Component", "Role and Resource Policies", "Enforces role permissions, resource ownership, and access restrictions.")
        Component(users, "User and Account Component", "Application Module", "Manages user accounts, profiles, and role-related account information.")
        Component(companyReg, "Company Registration Component", "Application Module", "Handles company registration submissions and University Supervisor confirmation or rejection.")
        Component(opportunities, "Company and Opportunity Component", "Application Module", "Manages company information and internship or attachment opportunities.")
        Component(applications, "Application Component", "Application Module", "Handles student applications and Company Representative acceptance or rejection decisions.")
        Component(interviews, "Interview Component", "Application Module", "Coordinates interview scheduling and records interview outcomes.")
        Component(placements, "Placement Component", "Application Module", "Handles the distinct formal placement action after a successful interview.")
        Component(logbooks, "Logbook Component", "Application Module", "Manages student digital logbook entries and their associated records.")
        Component(reporting, "Reporting Component", "Application Module", "Prepares and submits reports for University Supervisor use and read-only University Administrator access.")
        Component(documents, "Document Management Component", "Application Module", "Coordinates document metadata, upload validation, retrieval permissions, and storage integration.")
        Component(notifications, "Notification Component", "Application Module", "Creates notification requests and dispatches asynchronous notification jobs.")
        Component(persistence, "Persistence Component", "Repositories / ORM", "Provides controlled access to PostgreSQL through repositories and database sessions.")
        Component(jobAdapter, "Background Job Adapter", "Celery Integration", "Publishes asynchronous tasks for processing by the Celery worker.")
        Component(storageAdapter, "Storage Adapter", "Storage Integration", "Provides an abstraction for storing and retrieving documents from the configured storage provider.")
    }

    Rel(student, api, "Uses", "HTTPS / REST")
    Rel(companyRep, api, "Uses", "HTTPS / REST")
    Rel(supervisor, api, "Uses", "HTTPS / REST")
    Rel(admin, api, "Uses", "HTTPS / REST")

    Rel(api, auth, "Delegates authentication to")
    Rel(api, access, "Checks access through")
    Rel(api, users, "Routes account requests to")
    Rel(api, companyReg, "Routes registration requests to")
    Rel(api, opportunities, "Routes opportunity requests to")
    Rel(api, applications, "Routes application requests to")
    Rel(api, interviews, "Routes interview requests to")
    Rel(api, placements, "Routes placement requests to")
    Rel(api, logbooks, "Routes logbook requests to")
    Rel(api, reporting, "Routes reporting requests to")
    Rel(api, documents, "Routes document requests to")

    Rel(auth, users, "Retrieves account information")
    Rel(access, users, "Checks user role and identity")
    Rel(companyReg, persistence, "Reads and writes registration data")
    Rel(opportunities, persistence, "Reads and writes company and opportunity data")
    Rel(applications, persistence, "Reads and writes application data")
    Rel(interviews, persistence, "Reads and writes interview data")
    Rel(placements, persistence, "Reads and writes placement data")
    Rel(logbooks, persistence, "Reads and writes logbook data")
    Rel(reporting, persistence, "Reads report data and stores submitted reports")
    Rel(users, persistence, "Reads and writes account data")
    Rel(documents, persistence, "Stores document metadata")
    Rel(notifications, jobAdapter, "Requests asynchronous notification tasks")
    Rel(reporting, jobAdapter, "Requests asynchronous report tasks where required")
    Rel(documents, storageAdapter, "Requests document storage and retrieval")
    Rel(persistence, postgres, "Reads and writes", "SQL")
    Rel(jobAdapter, redis, "Publishes tasks through", "Celery broker")
    Rel(worker, redis, "Consumes queued tasks from")
    Rel(storageAdapter, storage, "Stores and retrieves files")
```

**Diagram interpretation:** The API Entry Point receives requests and delegates them to the appropriate functional component. Functional components use the Persistence Component to access authoritative data. Long-running or asynchronous work is delegated to the background worker through the job adapter. The background worker is a separate container and is not an internal component of the API Application.

## 5. Component Descriptions

### 5.1 API Entry Point

**Technology:** FastAPI routers and request handling.

**Responsibilities:**

- Exposes the application's REST API endpoints.
- Receives HTTP requests from the frontend.
- Validates incoming request data using request schemas.
- Routes requests to the appropriate functional component.
- Applies common request handling and error responses.
- Returns appropriate HTTP status codes and response data.
- Provides API documentation through OpenAPI where enabled.

**Architectural boundary:**

The API Entry Point must not contain core business logic. Business rules belong in the relevant application components and their service functions.

### 5.2 Authentication Component

**Responsibilities:**

- Authenticates registered users.
- Validates login credentials.
- Verifies authentication tokens or sessions.
- Handles authentication-related failures.
- Provides authenticated user identity to the request-processing layer.
- Supports secure logout or session invalidation where applicable.

**Security considerations:**

- Passwords must be stored using an appropriate adaptive password-hashing algorithm.
- Plain-text passwords must never be stored.
- Authentication credentials and secrets must not be exposed in API responses or application logs.
- Authentication must be required for protected endpoints.

Authentication establishes who the user is. It does not, by itself, determine what the user is allowed to do. That responsibility belongs to the Authorisation Component.

### 5.3 Authorisation Component

**Responsibilities:**

- Enforces role-based access control.
- Checks whether the authenticated user can perform a requested operation.
- Verifies resource ownership where required.
- Prevents users from accessing records belonging to other users without permission.
- Enforces read-only restrictions for the University Administrator.
- Prevents the University Supervisor from performing company-side placement decisions.

**Principal role boundaries:**

| Role                     | Permitted responsibilities                                                                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Student                  | Access personal account information, view opportunities, submit applications, view relevant application and placement information, and manage personal logbook entries.                     |
| Company Representative   | Manage company information and opportunities, review applications, accept or reject applications, schedule interviews, record interview outcomes, and formally place successful applicants. |
| University Supervisor    | Review company registration submissions, confirm or reject company registrations, and prepare and submit reports.                                                                           |
| University Administrator | View reports submitted by the University Supervisor.                                                                                                                                        |

Additional permissions must not be assumed without confirmation of the business requirements.

For example, logbook review, student evaluation, and supervisor feedback permissions remain subject to stakeholder confirmation.

**Security considerations:**

- Apply authorisation checks on the server side.
- Do not rely on frontend visibility or disabled buttons as security controls.
- Return `401 Unauthorized` when authentication is missing or invalid.
- Return `403 Forbidden` when an authenticated user lacks permission.
- Validate resource ownership before returning or modifying protected records.

### 5.4 User and Account Component

**Responsibilities:**

- Manages user account records.
- Maintains user profile information.
- Associates accounts with their authorised system roles.
- Provides account information to authentication and authorisation processes.
- Supports account status and profile-management operations.

**Main data:**

- User identifier.
- Full name.
- Email address.
- Authentication-related information.
- Assigned role.
- Account status.
- Profile information.

The component must ensure that role assignments are controlled and cannot be changed through unauthorised user requests.

### 5.5 Company Registration Component

**Responsibilities:**

- Receives company registration submissions from the Company Representative.
- Validates required registration information.
- Maintains registration status.
- Makes pending registrations available to the University Supervisor.
- Records the University's confirmation or rejection decision.
- Records the decision timestamp and responsible user.
- Prevents unconfirmed companies from accessing functions restricted to approved companies.

**Primary workflow:**

1. The Company Representative submits company registration information.
2. The system validates the submitted information.
3. The registration is stored with a pending status.
4. The University Supervisor reviews the registration.
5. The University Supervisor confirms or rejects the registration.
6. The system records the decision and updates the registration status.
7. The Company Representative can view the registration outcome.

**Important business rule:**

Company registration approval is performed by the University Supervisor. It is not the same as approving a student application or confirming a student placement.

### 5.6 Company and Opportunity Component

**Responsibilities:**

- Maintains company information associated with the Company Representative.
- Allows the Company Representative to create and manage opportunities.
- Stores opportunity descriptions and requirements.
- Controls opportunity publication and availability.
- Allows students to view available opportunities.
- Prevents unauthorised users from modifying company or opportunity records.

**Main data:**

- Company identifier.
- Company details.
- Opportunity identifier.
- Opportunity title.
- Description.
- Required qualifications or skills.
- Location.
- Application deadline.
- Opportunity status.

Only the Company Representative is treated as the company-side role in this architecture.

### 5.7 Application Component

**Responsibilities:**

- Allows students to submit applications to available opportunities.
- Validates application submissions.
- Associates each application with a student and an opportunity.
- Allows the Company Representative to review submitted applications.
- Records acceptance or rejection decisions.
- Maintains application status and decision history.
- Prevents unauthorised modification of application records.

**Primary workflow:**

1. A student selects an available opportunity.
2. The student submits an application.
3. The system validates the submission.
4. The application is stored with an appropriate initial status.
5. The Company Representative reviews the application.
6. The Company Representative accepts or rejects the application.
7. The system records the decision.
8. If accepted, the application becomes eligible for the interview process.

**Important business rule:**

Application acceptance does not automatically create a placement. It only permits the next stage of the process: interview scheduling.

### 5.8 Interview Component

**Responsibilities:**

- Allows the Company Representative to schedule an interview for an accepted applicant.
- Stores interview details.
- Associates the interview with the relevant application.
- Records interview dates, times, and other confirmed interview information.
- Records the interview outcome.
- Makes the outcome available to authorised users.

**Primary workflow:**

1. The Company Representative accepts a student's application.
2. The Company Representative schedules an interview.
3. The system records the interview details.
4. The interview takes place.
5. The Company Representative records the interview outcome.
6. If the applicant passes, the application becomes eligible for formal placement.
7. If the applicant does not pass, the application remains unplaced and follows the applicable business outcome.

**Important business rule:**

Scheduling an interview or recording a successful interview outcome must not automatically create a formal placement.

### 5.9 Placement Component

**Responsibilities:**

- Handles formal placement of applicants who have passed the interview.
- Allows the Company Representative to perform the formal placement action.
- Validates that the relevant application has passed the required preceding stages.
- Creates and maintains placement records.
- Associates placement information with the student, company, opportunity, and relevant application.
- Maintains placement status and relevant dates.
- Prevents duplicate or invalid placement records.

**Primary workflow:**

1. The application has been accepted by the Company Representative.
2. An interview has been scheduled and conducted.
3. The Company Representative records a successful interview outcome.
4. The Company Representative initiates the distinct formal placement action.
5. The system validates the application and interview state.
6. The system creates the formal placement record.
7. The placement becomes available to authorised users.

**Important business rule:**

Formal placement is a separate business action. It must not happen automatically when an application is accepted, an interview is scheduled, or an interview outcome is recorded as successful.

The University Supervisor does not approve student placements under the currently confirmed workflow.

### 5.10 Logbook Component

**Responsibilities:**

- Allows students to create digital logbook entries.
- Stores logbook entries and their associated student records.
- Allows students to view and manage their own permitted entries.
- Validates submitted logbook information.
- Maintains timestamps and entry history where required.

**Main data:**

- Logbook identifier.
- Student identifier.
- Entry date.
- Entry description.
- Submission timestamp.
- Entry status, if required by the confirmed workflow.

**Scope limitation:**

This component currently covers student logbook entry management.

The identity and permissions of any logbook reviewer, including whether the University Supervisor reviews entries, have not yet been confirmed. Therefore, this architecture does not assign logbook approval, evaluation, or feedback permissions to the University Supervisor or any other role.

### 5.11 Reporting Component

**Responsibilities:**

- Retrieves relevant system information for reporting.
- Allows the University Supervisor to prepare reports.
- Allows the University Supervisor to submit reports.
- Stores submitted report information and metadata.
- Provides read-only access to submitted reports for the University Administrator.
- Enforces report visibility restrictions.
- Supports asynchronous report generation where processing is lengthy.

**Primary workflow:**

1. The University Supervisor requests or prepares a report.
2. The Reporting Component retrieves the required authorised data.
3. The report is prepared.
4. The University Supervisor submits the report.
5. The system stores the submitted report and its metadata.
6. The University Administrator can view the submitted report.
7. The University Administrator cannot modify or approve the report through this workflow.

**Important business rule:**

The University Supervisor prepares and submits reports. The University Administrator has read-only access to those reports.

The exact report templates, fields, export formats, and reporting schedule remain subject to requirements confirmation.

### 5.12 Document Management Component

**Responsibilities:**

- Coordinates document upload and retrieval operations.
- Validates permitted document types and file sizes.
- Stores document metadata in PostgreSQL.
- Delegates file storage and retrieval to the Storage Adapter.
- Enforces access permissions before documents are retrieved.
- Prevents unauthorised access to private documents.

**Data ownership:**

The component owns document metadata and access coordination. The actual file contents are stored through the configured document-storage provider.

**Scope limitation:**

The exact object-storage provider has not yet been confirmed. The architecture therefore defines a storage abstraction rather than assuming a specific provider.

### 5.13 Notification Component

**Responsibilities:**

- Creates notification requests based on relevant business events.
- Prepares notification content and recipient information.
- Dispatches asynchronous notification tasks.
- Avoids performing lengthy notification delivery operations during normal API request processing.
- Records notification status where required.

Potential notification events include:

- Company registration confirmation or rejection.
- Application acceptance or rejection.
- Interview scheduling.
- Interview outcome.
- Formal placement.
- Report submission, where applicable.

**Scope limitation:**

The final notification channels and provider have not yet been confirmed. Email and SMS are possible channels, but no specific provider is assumed in this document.

The Notification Component coordinates notification requests. Actual asynchronous processing and delivery are handled by the separate Celery Background Worker.

### 5.14 Persistence Component

**Technology:** PostgreSQL with an appropriate Python ORM or database-access layer.

**Responsibilities:**

- Provides controlled database access to application components.
- Manages database sessions and transactions.
- Executes database queries through repositories or equivalent data-access functions.
- Persists application records.
- Supports data consistency and integrity.
- Handles database-level errors and transaction rollback.

**Architectural rule:**

Functional components should not create uncontrolled database connections or duplicate database-access logic. Database operations should pass through the established persistence layer.

PostgreSQL remains the authoritative system of record for application and business data.

### 5.15 Background Job Adapter

**Technology:** Celery integration with Redis as the configured broker.

**Responsibilities:**

- Accepts asynchronous task requests from API components.
- Publishes tasks for processing by the Celery worker.
- Separates long-running work from normal HTTP request handling.
- Provides a consistent integration point for background processing.

Potential asynchronous tasks include:

- Notification delivery.
- Report generation.
- Other approved scheduled or long-running operations.

**Architectural boundary:**

The Background Job Adapter is part of the API Application's integration logic. The Celery worker is a separate deployable container and owns task execution.

### 5.16 Storage Adapter

**Responsibilities:**

- Provides a consistent interface for document storage and retrieval.
- Communicates with the configured storage provider.
- Abstracts provider-specific implementation details from the Document Management Component.
- Handles storage errors and retrieval failures.
- Supports secure access to stored files.

The storage provider remains to be selected and confirmed.

---

## 6. Component Interaction and Key Workflows

### 6.1 Company Registration

1. The Company Representative sends a registration request through the API Entry Point.
2. The Authentication Component verifies the user's identity.
3. The Authorisation Component checks that the user is permitted to register a company.
4. The Company Registration Component validates the registration information.
5. The Persistence Component stores the registration with a pending status.
6. The University Supervisor retrieves pending registrations.
7. The University Supervisor confirms or rejects the registration.
8. The Company Registration Component records the decision through the Persistence Component.

### 6.2 Opportunity Creation

1. The Company Representative submits an opportunity request.
2. The API Entry Point forwards the request to the Company and Opportunity Component.
3. Authentication and authorisation checks are performed.
4. The component validates the company and opportunity information.
5. The Persistence Component stores the opportunity.
6. Students can retrieve published opportunities through authorised API endpoints.

### 6.3 Student Application and Interview

1. A student submits an application to an available opportunity.
2. The Application Component validates and stores the application.
3. The Company Representative retrieves and reviews the application.
4. The Company Representative accepts or rejects the application.
5. If accepted, the Interview Component can be used to schedule an interview.
6. The Company Representative records the interview outcome.
7. A successful interview makes the application eligible for formal placement.

### 6.4 Formal Placement

1. The Company Representative initiates the formal placement action.
2. The Placement Component retrieves the relevant application and interview records.
3. The component validates that the application was accepted and the interview outcome was successful.
4. The component creates the placement record.
5. The Persistence Component commits the transaction.
6. The system makes the placement information available to authorised users.

The placement action must be explicitly initiated by the Company Representative.

### 6.5 Digital Logbook

1. The student submits a logbook entry.
2. The Logbook Component validates the entry.
3. The Authorisation Component verifies that the student is permitted to create or modify the relevant entry.
4. The Persistence Component stores the entry.
5. The student can retrieve their permitted logbook records.

Logbook review and evaluation workflows are excluded until the responsible role and permissions are confirmed.

### 6.6 Report Preparation and Viewing

1. The University Supervisor requests or prepares a report.
2. The Reporting Component retrieves the required data.
3. The report is prepared and submitted.
4. The Persistence Component stores the report record and metadata.
5. The University Administrator requests access to submitted reports.
6. The Authorisation Component verifies the administrator's read-only permission.
7. The Reporting Component returns the permitted report data.

### 6.7 Asynchronous Notification

1. A business component identifies an event that requires a notification.
2. The Notification Component prepares the notification request.
3. The Background Job Adapter publishes the task through the Celery integration.
4. Redis acts as the configured message broker.
5. The Celery Background Worker consumes the task.
6. The worker processes the notification using the configured delivery provider, once selected.

The API should not wait for external notification delivery to complete before returning a successful response for an otherwise successful business operation.

---

## 7. Component Boundaries and Data Ownership

| Component               | Primary responsibility             | Main data or records                             |
| ----------------------- | ---------------------------------- | ------------------------------------------------ |
| Authentication          | Identity verification              | Authentication and session/token-related records |
| Authorisation           | Permission enforcement             | Role and access-policy information               |
| User and Account        | User account management            | Users, profiles, role assignments                |
| Company Registration    | Company enrolment workflow         | Company registration and decision records        |
| Company and Opportunity | Company and opportunity management | Company profiles, opportunities                  |
| Application             | Student application workflow       | Applications and decisions                       |
| Interview               | Interview workflow                 | Interview schedules and outcomes                 |
| Placement               | Formal placement workflow          | Placement records                                |
| Logbook                 | Student logbook management         | Logbook entries                                  |
| Reporting               | Report preparation and submission  | Reports and report metadata                      |
| Document Management     | Document coordination              | Document metadata and references                 |
| Notification            | Notification coordination          | Notification requests and status records         |
| Persistence             | Data access and transactions       | Database sessions and repository operations      |
| Background Job Adapter  | Asynchronous task dispatch         | Task publication and integration metadata        |
| Storage Adapter         | File-storage integration           | File references and storage operations           |

PostgreSQL is the authoritative source of business data.

Redis is used for background-job brokering and caching where appropriate. It must not replace PostgreSQL as the authoritative store for business records.

The actual file contents are held by the configured document-storage provider, while document metadata and access information are maintained by the application.

---

## 8. Security and Authorisation Boundaries

Security is enforced at the API boundary and within the relevant application components.

The following controls apply:

1. All protected API endpoints require authentication.
2. Authorisation is checked on the server side.
3. Role permissions are enforced consistently.
4. Resource ownership is checked before private records are returned or modified.
5. Company Representatives cannot access or modify another company's private records without explicit permission.
6. Students cannot access another student's private applications or logbook records.
7. Only the University Supervisor can confirm or reject company registrations under the confirmed workflow.
8. Only the Company Representative performs company-side application decisions, interview scheduling, and formal placement.
9. The University Administrator has read-only access to submitted reports.
10. The University Administrator cannot modify report records or perform unrelated workflow actions.
11. Sensitive documents must be protected by access checks.
12. Passwords, tokens, and secrets must not be exposed in logs or API responses.
13. Database credentials and external-service credentials must be supplied through secure configuration rather than committed to source control.

The frontend may hide actions that a user is not permitted to perform, but the backend remains responsible for enforcing every permission.

---

## 9. Technology and Integration Mapping

| Architectural element            | Agreed or proposed technology                                     | Purpose                               |
| -------------------------------- | ----------------------------------------------------------------- | ------------------------------------- |
| API Entry Point                  | FastAPI                                                           | REST API and request handling         |
| Backend language                 | Python 3.11+                                                      | Application implementation            |
| Authentication and authorisation | FastAPI-compatible security dependencies and application policies | Identity and permission enforcement   |
| Data persistence                 | PostgreSQL                                                        | Authoritative relational data store   |
| ORM / database access            | To be finalised by the team                                       | Database interaction                  |
| Background Job Adapter           | Celery                                                            | Asynchronous task publication         |
| Message broker                   | Redis                                                             | Background-task brokering             |
| Background Worker                | Celery with Python                                                | Asynchronous task execution           |
| Document storage                 | Provider TBD                                                      | Document file storage                 |
| Frontend                         | React, Vite, TypeScript, Tailwind CSS                             | User interface                        |
| Containerisation                 | Docker and Docker Compose                                         | Local and deployment environments     |
| CI/CD                            | GitHub Actions                                                    | Automated quality checks and delivery |

The technologies listed as agreed reflect the later project stack decisions. Any unresolved implementation choice must be confirmed by the team and documented through the appropriate Architecture Decision Record.

---

## 10. Error Handling and Reliability Considerations

The components should handle errors in a consistent and controlled manner.

| Situation                                   | Expected behaviour                                                     |
| ------------------------------------------- | ---------------------------------------------------------------------- |
| Missing or invalid authentication           | Return `401 Unauthorized`                                            |
| Authenticated user lacks permission         | Return `403 Forbidden`                                               |
| Requested record does not exist             | Return `404 Not Found`                                               |
| Invalid request data                        | Return `422 Unprocessable Entity` where appropriate                  |
| Duplicate or conflicting business operation | Return an appropriate conflict response, such as `409 Conflict`      |
| Database operation fails                    | Roll back the affected transaction and return a controlled error       |
| Background task cannot be published         | Record the failure and apply an appropriate retry or recovery strategy |
| Document storage is unavailable             | Return a controlled error without exposing internal provider details   |
| Notification delivery fails                 | Handle retries and record the final task outcome where supported       |

Business operations that modify related records should use appropriate database transactions.

For example, the formal placement operation should validate the relevant application and interview state before creating the placement record. The system should prevent duplicate formal placements where the business rules prohibit them.

Background tasks should be designed to handle retries safely. Where a task may be delivered more than once, the worker should avoid creating duplicate business effects.

---

## 11. Testability and Maintainability

The modular monolith architecture supports independent testing of application components without requiring each component to be deployed separately.

The following testing approach is recommended:

| Component               | Suggested tests                                                                     |
| ----------------------- | ----------------------------------------------------------------------------------- |
| Authentication          | Valid login, invalid credentials, invalid or expired session/token                  |
| Authorisation           | Role access, resource ownership, forbidden actions                                  |
| User and Account        | Account creation, profile updates, role restrictions                                |
| Company Registration    | Submission, confirmation, rejection, invalid registration                           |
| Company and Opportunity | Opportunity creation, update, publication, access restrictions                      |
| Application             | Application submission, acceptance, rejection, duplicate submission                 |
| Interview               | Interview scheduling, outcome recording, invalid state transitions                  |
| Placement               | Successful placement, failed eligibility validation, duplicate placement prevention |
| Logbook                 | Entry creation, validation, student ownership restrictions                          |
| Reporting               | Report preparation, submission, administrator read-only access                      |
| Document Management     | File validation, upload, retrieval permissions, storage failure                     |
| Notification            | Task creation, dispatch, retry and failure handling                                 |
| Persistence             | Repository operations, transaction handling, database constraints                   |

Application components should expose clear service interfaces and avoid depending directly on unrelated components' internal implementation details.

Where one component needs another component's functionality, it should use an explicit service interface or application-level function.

The team should avoid circular dependencies between functional components.

---

## 12. Traceability to Requirements and Business Workflows

The component architecture supports the following requirement areas:

| Requirement area                     | Responsible component(s)             |
| ------------------------------------ | ------------------------------------ |
| User authentication                  | Authentication, User and Account     |
| Role-based access control            | Authorisation                        |
| Company registration                 | Company Registration                 |
| University confirmation of companies | Company Registration, Authorisation  |
| Company profile management           | Company and Opportunity              |
| Opportunity creation and management  | Company and Opportunity              |
| Opportunity discovery                | Company and Opportunity              |
| Student applications                 | Application                          |
| Application acceptance or rejection  | Application                          |
| Interview scheduling                 | Interview                            |
| Interview outcome recording          | Interview                            |
| Formal placement                     | Placement                            |
| Student digital logbooks             | Logbook                              |
| Report preparation and submission    | Reporting                            |
| Administrator report viewing         | Reporting, Authorisation             |
| Document upload and retrieval        | Document Management, Storage Adapter |
| Notification coordination            | Notification, Background Job Adapter |
| Data storage and retrieval           | Persistence                          |

The final requirements IDs should be cross-checked against the approved requirements document before this table is treated as complete traceability.

---

## 13. Alignment with the Level 2 Container Architecture

The approved M2-02 Level 2 document describes the API Application using Node.js, Express, and TypeScript. The later agreed project stack uses FastAPI and Python 3.11+.

There are also differences between the roles and workflows shown in the earlier Level 2 document and the later confirmed business requirements.

This Level 3 design follows the later agreed stack and confirmed role/workflow definitions.

The following follow-up work is required to maintain consistency across the architecture documents:

1. Update the API Application technology description in the Level 2 architecture to FastAPI and Python 3.11+.
2. Update the Background Worker technology description to Celery with Python.
3. Review the Level 2 people and role descriptions against the confirmed roles: Student, Company Representative, University Supervisor, and University Administrator.
4. Confirm that the Level 2 workflow descriptions reflect the separate application, interview, and formal placement stages.
5. Review the document-storage and external-service descriptions once the team confirms the actual providers and integrations.

These updates should be coordinated with the M2-02 document owner rather than silently changing the approved Level 2 deliverable as part of this issue.

---

## 14. Assumptions and Outstanding Decisions

The following matters remain open and should not be treated as confirmed implementation decisions:

| Item                                       | Current position                                |
| ------------------------------------------ | ----------------------------------------------- |
| Backend framework                          | FastAPI, Python 3.11+ is the later agreed stack |
| ORM/database access library                | To be confirmed by the team                     |
| Authentication mechanism                   | Exact token/session approach to be confirmed    |
| External university SSO                    | Not confirmed for the initial release           |
| Student Information System integration     | Not confirmed for the initial release           |
| Notification provider                      | Not selected                                    |
| Notification channels                      | To be confirmed                                 |
| Document-storage provider                  | Not selected                                    |
| Logbook review permissions                 | Not confirmed                                   |
| Academic supervisor evaluation workflow    | Not confirmed                                   |
| Report templates and formats               | To be confirmed                                 |
| Interview rescheduling rules               | To be confirmed                                 |
| Placement cancellation and amendment rules | To be confirmed                                 |

The architecture should be updated when these decisions are confirmed.

## 15. Conclusion

The Level 3 component architecture decomposes the API Application into distinct functional and supporting components within a modular monolith.

The design separates authentication, authorisation, user management, company registration, opportunities, applications, interviews, placements, logbooks, reporting, documents, and notifications.

It also separates business logic from persistence, background-job dispatch, and document-storage integration.

The architecture reflects the currently confirmed business workflows and role boundaries while identifying unresolved decisions that require further stakeholder or technical confirmation.

This decomposition provides a foundation for implementation, component-level testing, and future architectural refinement.

---

## 16. Review Checklist

Before marking M2-03 complete, the team should verify:

- [ ] The diagram decomposes only the API Application container.
- [ ] The architecture uses the later agreed FastAPI/Python stack.
- [ ] The design follows the modular monolith approach.
- [ ] Each component has a clear responsibility.
- [ ] Component relationships and dependencies are understandable.
- [ ] PostgreSQL is identified as the authoritative data store.
- [ ] Redis and Celery are represented as supporting background-processing infrastructure.
- [ ] The Celery worker is not incorrectly represented as an internal API component.
- [ ] Company Representative is the only company-side role.
- [ ] University Supervisor confirms or rejects company registrations.
- [ ] Company Representatives manage opportunities and student applications.
- [ ] Application acceptance is separate from interview scheduling.
- [ ] A successful interview is separate from formal placement.
- [ ] Formal placement is a distinct Company Representative action.
- [ ] University Administrator has read-only access to submitted reports.
- [ ] No unconfirmed logbook-review or student-evaluation permissions have been assigned.
- [ ] Unconfirmed external integrations are labelled as such.
- [ ] The Level 2 technology and role inconsistencies are documented for follow-up.
- [ ] The final document is reviewed and committed through the team's agreed Git workflow.
