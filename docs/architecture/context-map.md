
# System Context Map — UG Internship & Industrial Attachment Management Portal (P10)

## 1. Purpose & Scope

This document defines the **System Context Map** for the **University of Ghana (UG) Internship & Industrial Attachment Management Portal (Option P10)** for DCIT 415 (First Semester 2026/2027, Department of Computer Science). It establishes the portal's system boundary, primary user groups, key information exchanges, and the boundary between confirmed scope and unconfirmed external dependencies.

## 2. System Boundary Definition

- **Inside the System Boundary (`UG Internship & Industrial Attachment Portal`):** Web application interface, role-based access workflows, internship opportunity listings and student applications, placement status and allocation tracking, weekly logbook recording and verification workflows, attachment document/report handling, and department reporting/progress views.
- **Outside the System Boundary:** All human stakeholders and external institutional or third-party systems (including any unconfirmed identity, messaging, storage, or student-record systems; citation 4).

## 3. Primary External Actors & Information Exchanges

1. **Student:** Browses internship postings, submits applications and attachment documents/reports, records weekly logbook entries, and views placement/verification status[cite: 4].
2. **Company Representative:** Manages company profile details, publishes and updates internship opportunities, reviews student applications, and records placement/offer decisions[cite: 4].
3. **Workplace / Company Supervisor:** Reviews weekly student logbook entries, verifies attachment activities, and submits workplace evaluations[cite: 4].
4. **Academic Supervisor:** Views assigned students, reviews logbooks/reports, and records academic supervision feedback and assessments[cite: 4].
5. **Department Administrator (Coordinator):** Oversees attachment workflows, reviews company/placement records, manages supervision/allocation oversight, and generates cohort/progress reports[cite: 4].

## 4. System Context Diagram (Mermaid)

Solid lines represent **in-scope portal interactions** aligned with DCIT 415 P10 requirements[cite: 4]; dashed lines represent **unconfirmed / potential external dependencies** pending departmental and technical confirmation.

```mermaid
flowchart LR
    subgraph Boundary["System Boundary: UG Internship & Industrial Attachment Portal (P10)"]
        Portal["UG Internship & Industrial<br/>Attachment Portal"]
    end

    Student["Student"]
    CompanyRep["Company Representative"]
    WorkplaceSup["Workplace / Company Supervisor"]
    AcademicSup["Academic Supervisor"]
    DeptAdmin["Department Administrator"]

    SSO["UG Identity / SSO<br/>(Unconfirmed)"]
    NotifySvc["Email & SMS Services<br/>(Unconfirmed)"]
    DocStore["External Document Storage<br/>(Unconfirmed)"]
    SIS["University Student Info System<br/>(Unconfirmed)"]

    Student -->|"Postings, applications, logbooks, reports"| Portal
    Portal -->|"Application status, feedback, placement updates"| Student

    CompanyRep -->|"Company profile, vacancies, applicant decisions"| Portal
    Portal -->|"Applicant submissions & placement records"| CompanyRep

    WorkplaceSup -->|"Logbook verifications & workplace evaluations"| Portal
    Portal -->|"Assigned student logbooks & review items"| WorkplaceSup

    AcademicSup -->|"Supervision notes & academic assessments"| Portal
    Portal -->|"Assigned students, logbooks & progress data"| AcademicSup

    DeptAdmin -->|"Oversight actions, allocations & report requests"| Portal
    Portal -->|"Cohort tracking, compliance & summary reports"| DeptAdmin

    Portal -.->|"Potential auth integration"| SSO
    Portal -.->|"Potential alerts & notices"| NotifySvc
    Portal -.->|"Potential attachment/report files"| DocStore
    Portal -.->|"Potential student record sync"| SIS
```

## 5. Assumptions & Unconfirmed External Dependencies

- **Unconfirmed External Systems:**
  - **University Single Sign-On (SSO):** Authentication mechanism is not yet confirmed as direct UG SSO integration.
  - **Email and SMS Notification Services:** External delivery providers and credentials are not yet confirmed.
  - **External Document Storage:** Whether files/reports use dedicated external object storage or internal storage remains to be confirmed.
  - **University Student Information System (SIS):** Automated student/enrollment synchronization is treated as an unconfirmed dependency.
- **Open Stakeholder & Policy Validations:**
  - Exact authentication flow (SSO vs. institutional/local credentials and onboarding rules).
  - Company application review and placement decision workflow details.
  - Academic and workplace supervisor assignment rules and department approval steps.

## 6. Alignment Notes

- Follows the DCIT 415 Capstone Project Handbook scope for Option P10 and aligns with team governance on GitHub (`https://github.com/GEN-Z-CODE-HUB`) and Microsoft Teams[cite: 4].
