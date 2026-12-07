# C4 Level 2 — Container Architecture


**Issue:** #23 — M2-02: Design C4 Level 2 — Container Architecture
**Milestone:** M2 — Architecture and Design
**Status:** Approved

## 1. Purpose

This document identifies the major deployable containers that make up the UG Internship and Industrial Attachment Portal, their responsibilities, technologies, communication paths, data ownership, security boundaries, and scalability considerations.

It expands the system from the C4 Level 1 system context while remaining independent of individual components or classes. The choices below are architectural proposals and must be confirmed by the project team.

## 2. Scope and Inputs

This design is based on:

- `docs/architecture/context-map.md`
- `docs/requirements.md`
- The core stakeholder workflows
- The proposed React, Node.js, Express, PostgreSQL, Docker and REST stack
- The NFRs for performance, scalability, reliability, security and maintainability
- The planned modular-monolith architecture recorded as a proposed ADR direction

## 3. Proposed Container Architecture

```mermaid
C4Container
    title Container Diagram — UG Internship and Industrial Attachment Portal

    Person(student, "Student", "Discovers opportunities, applies, maintains logbooks and submits reports")
    Person(company, "Company Representative", "Manages opportunities and reviews applications")
    Person(workplaceSupervisor, "Workplace Supervisor", "Verifies logbooks and submits workplace evaluations")
    Person(acadSupervisor, "Academic Supervisor", "Reviews assigned students and logbooks")
    Person(admin, "Department Administrator", "Coordinates placements, supervisors and reports")

    System_Boundary(portal, "UG Internship and Industrial Attachment Portal") {
        Container(web, "Web Application", "React, TypeScript", "Provides role-specific dashboards and workflows for portal users")
        Container(api, "API Application", "Node.js, Express, TypeScript", "Provides REST endpoints and implements authentication and portal business workflows")
        Container(worker, "Background Worker", "Node.js", "Processes asynchronous notifications, report preparation and scheduled tasks")
        ContainerDb(database, "Primary Database", "PostgreSQL", "Stores users, roles, opportunities, applications, placements, logbooks, evaluations and reports")
        ContainerDb(cache, "Cache and Job Store", "Redis", "Caches frequently accessed data and stores background-job queues")
        ContainerDb(documentStore, "Document Storage", "S3-compatible object storage", "Stores CVs, application documents, logbooks, reports and supporting evidence")
    }

    System_Ext(identity, "UG Identity / SSO", "Potential future authentication provider")
    System_Ext(notifications, "Email / SMS Provider", "Potential external notification delivery provider")
    System_Ext(sis, "University SIS", "Potential future student record integration")

    Rel(student, web, "Uses", "HTTPS")
    Rel(company, web, "Uses", "HTTPS")
    Rel(workplaceSupervisor, web, "Uses", "HTTPS")
    Rel(acadSupervisor, web, "Uses", "HTTPS")
    Rel(admin, web, "Uses", "HTTPS")

    Rel(web, api, "Makes API requests", "JSON / HTTPS")
    Rel(api, database, "Reads from and writes to", "SQL / TLS")
    Rel(api, cache, "Caches data and creates jobs", "Redis protocol / TLS")
    Rel(api, documentStore, "Uploads and retrieves authorised documents", "S3-compatible API / HTTPS")
    Rel(api, identity, "Authenticates users", "HTTPS / OIDC; only if confirmed")
    Rel(api, notifications, "Requests notification delivery", "HTTPS / provider API")
    Rel(api, sis, "Requests or receives authorised student data", "HTTPS / integration protocol; only if confirmed")

    Rel(worker, cache, "Consumes jobs", "Redis protocol / TLS")
    Rel(worker, database, "Reads and updates workflow or report data", "SQL / TLS")
    Rel(worker, documentStore, "Creates or retrieves report and document files", "S3-compatible API / HTTPS")
    Rel(worker, notifications, "Requests asynchronous notification delivery", "HTTPS / provider API")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

## 4. Major Containers and Responsibilities

| Container           | Responsibility                                                                                                                                                                                                  |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Web Application     | Provide the role-specific portal interface, client-side validation, navigation and API integration. It does not replace server-side authorisation or data validation.                                           |
| API Application     | Authenticate and authorise users, implement portal workflows, validate input, enforce business rules and return REST resources. It acts as the single application entry point for the initial modular monolith. |
| Background Worker   | Perform tasks that should not block interactive requests, including notification delivery, scheduled reminders, export/report preparation and retryable document-processing jobs.                               |
| Primary Database    | Store the persistent relational data and maintain referential integrity, transactions and audit-relevant workflow changes.                                                                                      |
| Cache and Job Store | Cache suitable read-heavy data and hold background jobs. Cached data is not the system of record.                                                                                                               |
| Document Storage    | Store CVs, application documents, logbooks, reports and supporting evidence using object keys associated with authorised application records.                                                                   |

## 5. Technology Choices

| Container           | Proposed technology              | Rationale                                                                                                                                                    |
| ------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Web Application     | React and TypeScript             | Supports role-specific browser interfaces and is consistent with the proposed repository stack.                                                              |
| API Application     | Node.js, Express and TypeScript  | Suitable for REST APIs, JSON workflows and integration with TypeScript tooling. Express should be used with documented conventions and tests.                |
| Background Worker   | Node.js and a Redis-backed queue | Keeps asynchronous work in the Node.js ecosystem while avoiding the cost of a separate service.                                                              |
| Primary Database    | PostgreSQL                       | Suitable for connected records, relational constraints, transactions and reporting.                                                                          |
| Cache and Job Store | Redis                            | Provides low-latency caching and queue primitives. Cache and queue data must be considered replaceable rather than authoritative.                            |
| Document Storage    | S3-compatible object storage     | Separates large file data from relational records and supports independent size, retention and access controls. The provider may remain deployment-specific. |

The React, Node.js, Express and PostgreSQL choices remain dependent on the team’s final stack decision. Redis and a background worker should be introduced only if the agreed implementation confirms a need for asynchronous processing or caching. They are proposed containers rather than mandatory current deployments.

## 6. Communication Paths

| Source          | Destination                | Protocol / contract                     | Purpose                                                                                           |
| --------------- | -------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------- |
| User browser    | Web Application            | HTTPS                                   | Displays and submits role-based portal interactions.                                              |
| Web Application | API Application            | JSON over HTTPS                         | Reads and updates opportunities, applications, placements, logbooks, evaluations and reports.     |
| API Application | PostgreSQL                 | SQL over TLS                            | Performs transactions and persistent reads and writes.                                            |
| API Application | Redis                      | Redis protocol over a protected network | Caches suitable data and creates background jobs.                                                 |
| API Application | Object Storage             | S3-compatible HTTPS API                 | Uploads, retrieves or generates authorisation-controlled document URLs.                           |
| API Application | External Identity Provider | HTTPS and OIDC, if confirmed            | Authenticates users or exchanges an identity token.                                               |
| Worker          | Redis                      | Redis protocol over a protected network | Claims jobs and records job status.                                                               |
| Worker          | PostgreSQL                 | SQL over TLS                            | Reads and updates data required by asynchronous tasks.                                            |
| Worker          | Object Storage             | S3-compatible HTTPS API                 | Prepares or retrieves report and document files.                                                  |
| Worker          | Notification Provider      | Provider-specific HTTPS API             | Delivers email or SMS notifications.                                                              |
| API or Worker   | University SIS             | HTTPS / provider API, if confirmed      | Reads or synchronises authorised student data. No integration is assumed for the initial release. |

Communication is synchronous when a user action or API request needs an immediate result. Notification delivery, scheduled reminders and heavy report/export preparation are candidates for asynchronous processing.

## 7. Data Storage Responsibilities

| Store           | Stores                                                                                                                                                                            | Does not store                                                |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| PostgreSQL      | User and role records, company profiles, opportunities, applications, placements, assignments, logbooks, feedback, evaluations, report metadata and audit-relevant status changes | Large file contents and cached or disposable queue data       |
| Object Storage  | CVs, application evidence, attachment reports and logbook supporting documents                                                                                                    | User profiles and application workflow records                |
| Redis           | Cached query responses, short-lived session or rate-limit data if selected, and background-job records                                                                            | Authoritative portal records or the only copy of a job result |
| Web Application | Browser-only session state and temporary UI state                                                                                                                                 | Sensitive persistent records or authorisation decisions       |

PostgreSQL remains the system of record for portal workflow data. Redis may be cleared without replacing PostgreSQL or object-storage data. Object storage records must use identifiers that can be authorised and audited by the API.

## 8. Security Boundaries

### Authentication and access control

- The Web Application must use HTTPS.
- Protected API endpoints must require authentication.
- The API must enforce role and resource ownership for every operation.
- Students must not access unrelated applications or documents.
- Academic supervisors must only access assigned-student records.
- Department administrators must access only authorised departmental information.
- Company representatives must access records associated with their organisation.
- Authorisation decisions must not depend only on hidden fields or client-side checks.

### Data protection

- Personal records, CVs and evaluations must be handled in accordance with Ghana's Data Protection Act, 2012 (Act 843).
- Secrets must be supplied through environment variables or a secrets manager and must never be committed to Git.
- Database connections and external communication must use TLS where supported.
- Documents must use private storage and controlled download mechanisms.
- The initial demonstration environment must use synthetic data.

### Trust boundaries

- Browser to Web Application: user-controlled input.
- Web Application to API Application: bearer or cookie authentication and JSON API data.
- API to databases and storage: private application credentials and restricted network access.
- API or Worker to external systems: third-party credentials and provider-specific security controls.
- The database, object storage and Redis should not be publicly accessible except through approved deployment mechanisms.

## 9. Scalability and Availability

- The Web Application and API Application should be designed to scale horizontally if the deployment platform supports it.
- The API should remain stateless with respect to user sessions where a shared or external authentication mechanism is used.
- PostgreSQL connection pooling should be used to reduce database connection overhead.
- Redis may cache safe and non-sensitive read-heavy results with explicit expiration.
- Large report and notification work should be processed asynchronously.
- Database indexes should be introduced based on measured query and reporting patterns.
- Health checks should cover application availability and dependency access where appropriate.
- Database backups and restore procedures must be implemented and tested.

The target of at least 500 concurrent users in the NFRs requires load testing before deployment decisions are confirmed. Caching and worker scale-up are not substitutes for correct query design or database capacity.

## 10. Maintainability and Operational Concerns

- The API should be organised as a modular monolith with explicit business-module boundaries.
- Modules should include authentication, opportunities, applications, placements, logbooks, supervision and reporting responsibilities according to the approved requirements.
- Cross-module changes should be tested at service and integration levels.
- API contracts should use OpenAPI or an equivalent documented contract.
- Structured logs should identify request, workflow and error context without logging personal data or secrets.
- All containers should expose or support health and readiness checks appropriate to their function.
- Docker Compose or equivalent container configuration should support repeatable local startup.
- CI should validate builds, linting, unit and integration tests, container builds and dependency vulnerabilities.

## 11. Architecture Alternatives Considered

| Alternative                                                  | Why it was not selected for the initial proposal                                                                                                    |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Independent microservices for every portal module            | Adds distributed deployment, networking, tracing, transaction and data-ownership complexity that is disproportionate to the current scope and team. |
| Direct browser access to the database or object storage      | Violates the security boundary and prevents the API from consistently enforcing authorisation and validation.                                       |
| Storing CVs and reports in PostgreSQL as large binary fields | Adds database load and backup size and makes separate file lifecycle and access policies more difficult.                                            |
| Redis as the system of record                                | Redis should not replace PostgreSQL because cached and job data may be lost or temporarily inconsistent.                                            |
| Fully synchronous notification and report processing         | Long-running work may delay API requests and make peak application periods less predictable.                                                        |

## 12. Requirements Traceability

| Requirement area                         | Supporting container(s)                                                       |
| ---------------------------------------- | ----------------------------------------------------------------------------- |
| Authentication and role-based access     | Web Application and API Application                                           |
| Company profiles and opportunities       | Web Application, API Application and PostgreSQL                               |
| Student applications and status tracking | Web Application, API Application and PostgreSQL                               |
| Application documents                    | Web Application, API Application and Object Storage                           |
| Placements and supervisor assignment     | Web Application, API Application and PostgreSQL                               |
| Digital logbooks                         | Web Application, API Application, PostgreSQL and Object Storage for evidence  |
| Logbook feedback and evaluations         | git statusWeb Application, API Application and PostgreSQL                     |
| Department dashboards and reports        | Web Application, API Application, PostgreSQL and Background Worker            |
| Workflow notifications                   | API Application, Redis/Job Store, Background Worker and Notification Provider |
| Secure and restricted document access    | API Application and Object Storage                                            |
| 500-user scalability target              | Confirm the major containers and their responsibilities.                      |

| Requirement area                         | Supporting container(s)                                                             |
| ---------------------------------------- | ----------------------------------------------------------------------------------- |
| Authentication and role-based access     | Web Application and API Application                                                 |
| Company profiles and opportunities       | Web Application, API Application and PostgreSQL                                     |
| Student applications and status tracking | Web Application, API Application and PostgreSQL                                     |
| Application documents                    | Web Application, API Application and Object Storage                                 |
| Placements and supervisor assignment     | Web Application, API Application and PostgreSQL                                     |
| Digital logbooks                         | Web Application, API Application, PostgreSQL and Object Storage for evidence        |
| Logbook feedback and evaluations         | Web Application, API Application and PostgreSQL                                     |
| Department dashboards and reports        | Web Application, API Application, PostgreSQL and Background Worker                  |
| Workflow notifications                   | API Application, Redis/Job Store, Background Worker and Notification Provider       |
| Secure and restricted document access    | API Application and Object Storage                                                  |
| 500-user scalability target              | Stateless API instances, Redis cache, worker separation and PostgreSQL optimisation |

## 13. Team Review Checklist

- [ ] Confirm the major containers and their responsibilities.
- [ ] Confirm or revise the proposed technology choices.
- [ ] Confirm the API communication contract.
- [ ] Confirm PostgreSQL as the system of record.
- [ ] Confirm whether Redis and a background worker are required for the initial implementation.
- [ ] Confirm the object-storage provider and access model.
- [ ] Confirm external SSO, SIS and notification integrations remain out of scope until approved.
- [ ] Verify security boundaries and role-based access requirements.
- [ ] Discuss availability and scaling expectations.
- [ ] Record review comments and final decisions.
- [ ] Update ADRs and diagrams if a container or data responsibility changes.

