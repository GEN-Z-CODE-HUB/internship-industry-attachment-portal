# C4 Level 1 — System Context Diagram

**Project:** UG Internship & Industrial Attachment Management Portal (P10)
**Issue:** #22
**Milestone:** M2 — Architecture & Design
**Status:** Proposed for team review

## 1. Purpose

This document describes the system context for the UG Internship & Industrial Attachment Management Portal. It identifies the software system boundary, the people who interact with it, and external systems that may provide supporting services.

The portal is the single software system within the boundary. It is not possible to infer from the approved requirements that the external systems shown below are approved integrations.

## 2. System Boundary

### Inside the boundary

The **UG Internship & Industrial Attachment Management Portal** is responsible for:

- Role-based user authentication and authorisation.
- Managing student profiles and academic information.
- Publishing and searching internship opportunities.
- Accepting, reviewing, tracking and withdrawing applications.
- Recording placement decisions and confirmed placements.
- Maintaining digital logbooks and supporting documents.
- Supporting supervisor feedback and evaluations.
- Assigning academic supervisors.
- Configuring departmental programmes and deadlines.
- Recording important workflow status changes.
- Producing departmental dashboards and reports.
- Sending relevant workflow notifications.

### Outside the boundary

The following remain outside the portal's core system boundary:

- Students.
- Company representatives.
- Workplace or company supervisors.
- Academic supervisors.
- Department administrators.
- University identity, student-record and document-storage systems.
- Email and SMS providers.

## 3. Primary Actors

| Actor                          | Responsibilities and responsibilities within the context                                                                |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Student                        | Searches and applies for opportunities, uploads documents, maintains logbooks, tracks placements and receives feedback. |
| Company Representative         | Maintains a company profile, publishes opportunities, reviews applicants and records placement decisions.               |
| Workplace / Company Supervisor | Reviews student logbooks, verifies workplace activities and submits workplace evaluations.                              |
| Academic Supervisor            | Reviews assigned student information, logbooks and reports, provides feedback and submits evaluations.                  |
| Department Administrator       | Configures programmes and deadlines, assigns supervisors, monitors progress and generates reports.                      |

The workplace/company supervisor is included because it appeared in the existing system context and P10 documentation. It should be confirmed against the final approved stakeholder model.

## 4. C4 System Context Diagram

Solid arrows represent interactions supported by the approved requirements or existing context documentation. Dashed arrows represent proposed integrations that have not been confirmed.

```mermaid
flowchart LR
    Student["Person<br/>Student"]
    Company["Person<br/>Company Representative"]
    Workplace["Person<br/>Workplace / Company Supervisor"]
    Academic["Person<br/>Academic Supervisor"]
    Admin["Person<br/>Department Administrator"]

    subgraph Boundary["UG Internship & Industrial Attachment Portal"]
        Portal["Software System<br/>Internship & Industrial Attachment Portal"]
    end

    SSO["Software System<br/>University Identity / SSO<br/>Proposed"]
    SIS["Software System<br/>University Student Information System<br/>Proposed"]
    Documents["Software System<br/>External Document Storage<br/>Proposed"]
    EmailSMS["Software System<br/>Email & SMS Providers<br/>Proposed"]

    Student -->|"Manages profile, searches postings, submits applications and logbooks"| Portal
    Portal -->|"Displays opportunities, status, feedback and placement updates"| Student

    Company -->|"Maintains profile, publishes opportunities and reviews applications"| Portal
    Portal -->|"Provides applicant and placement information"| Company

    Workplace -->|"Submits logbook verifications and workplace evaluations"| Portal
    Portal -->|"Provides assigned student logbooks and evaluation tasks"| Workplace

    Academic -->|"Reviews students, provides feedback and submits evaluations"| Portal
    Portal -->|"Provides assigned students, logbooks and progress information"| Academic

    Admin -->|"Configures programmes, assigns supervisors and requests reports"| Portal
    Portal -->|"Provides dashboards, placement status and departmental reports"| Admin

    Portal -.->|"Potential authentication integration"| SSO
    Portal -.->|"Potential student-record synchronisation"| SIS
    Portal -.->|"Potential report and document storage"| Documents
    Portal -.->|"Potential email and SMS notifications"| EmailSMS
```

## 5. Information Exchanges

| Source                         | Destination                           | Information exchanged                                                                  | Status                  |
| ------------------------------ | ------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------- |
| Student                        | Portal                                | Profile details, applications, supporting documents, logbook entries and reports       | In scope                |
| Portal                         | Student                               | Opportunities, application and placement status, feedback and notifications            | In scope                |
| Company Representative         | Portal                                | Company profile, opportunities, applicant reviews and placement decisions              | In scope                |
| Portal                         | Company Representative                | Authorised applicant submissions and placement records                                 | In scope                |
| Workplace / Company Supervisor | Portal                                | Logbook verification and workplace evaluation                                          | Proposed for validation |
| Portal                         | Workplace / Company Supervisor        | Assigned student logbooks and evaluation tasks                                         | Proposed for validation |
| Academic Supervisor            | Portal                                | Feedback, supervision records and academic evaluations                                 | In scope                |
| Portal                         | Academic Supervisor                   | Assigned students, placement and logbook information                                   | In scope                |
| Department Administrator       | Portal                                | Programme configuration, supervisor assignments, oversight actions and report requests | In scope                |
| Portal                         | Department Administrator              | Dashboards, reports and programme summaries                                            | In scope                |
| Portal                         | University Identity / SSO             | Authentication and identity information                                                | Proposed, unconfirmed   |
| Portal                         | University Student Information System | Student or enrolment records                                                           | Proposed, unconfirmed   |
| Portal                         | External Document Storage             | Documents and reports                                                                  | Proposed, unconfirmed   |
| Portal                         | Email and SMS Providers               | Status alerts and notifications                                                        | Proposed, unconfirmed   |

## 6. Confirmed Scope and Proposed Integrations

### In-scope responsibilities

The following come from the stakeholder, requirements and existing context work:

- Four primary stakeholder roles: student, company, academic supervisor and department administrator.
- Role-based authentication and access control.
- Opportunity management and applications.
- Placement confirmation.
- Digital logbooks.
- Supervisor feedback and evaluations.
- Department monitoring and reporting.
- Status notifications.

### Proposed external integrations

The following integrations are shown because they may be required, but they are not confirmed for the initial release:

- University Single Sign-On.
- University Student Information System.
- External document storage.
- Email or SMS notification services.

An integration may move from proposed to confirmed only after stakeholder approval and requirements updates.

## 7. Assumptions

- The portal is a new software system; the external systems in this diagram are dependencies, not containers or internal components.
- External integrations are not approved for the initial release unless explicitly confirmed later.
- Notification channels are not yet defined.
- Company, student and supervisor access will be restricted to authorised records.
- The exact authentication mechanism has not been selected.
- The existence and duties of a workplace/company supervisor role require stakeholder validation.
- Personal data must be handled consistently with Ghana's Data Protection Act, 2012 (Act 843).

## 8. Unresolved Questions

1. Will the university provide an approved SSO integration?
2. Should portal authentication use university credentials or locally managed accounts?
3. Will the University Student Information System provide data, or will administrators maintain records manually?
4. Will document storage be internal or use an external provider?
5. Which email or SMS providers are approved?
6. Which role is responsible for approving or verifying logbook entries?
7. Is workplace/company supervision an independent stakeholder role or part of company administration?
8. What exact information may each external stakeholder view or download?
9. What notification events and delivery schedules are required?
10. How should records be retained and removed?

## 9. Traceability

- Issue: #22
- Existing requirements: `docs/requirements.md`
- Existing context work: `docs/architecture/context-map.md`
- Related prior work: Issue #9 / system context map
- Milestone: M2 — Architecture & Design

