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

- ## 5. Security, Privacy and Access-Control Requirements

_Issue M1-03 (#7). These requirements complement NFR-06 (Security: Access Control) in Section 4 and extend it to cover all five roles, document and logbook protection, auditability, secure development and Act 843._


### 5.1 Purpose and Scope

This section defines the security, privacy and access-control requirements of the platform. It covers the stakeholder roles, authentication and authorisation, protection of uploaded documents, logbooks and student information, auditability, secure development checks, and compliance with Ghana's Data Protection Act, 2012 (Act 843).

### 5.2 Stakeholder Roles

The issue refers to four stakeholder groups (students, companies, supervisors, department administrators). The team charter identifies five personas because "supervisors" covers two different responsibilities. This document therefore treats the two supervisor types separately.

| Role | Description |
|---|---|
| Student | Applies for placements, uploads documents, completes the digital logbook, tracks placement status |
| Host Company | Posts opportunities, reviews applicants, confirms placements, assigns a workplace supervisor |
| Workplace / Company Supervisor | Supervises assigned students at the company, signs logbook entries, submits workplace assessments |
| Academic Supervisor | Oversees assigned students for the department, reviews logbooks, submits academic grading |
| Department Coordinator / Administrator | Manages users, approves placements, assigns academic supervisors, oversees the programme and audit records |

### 5.3 Access-Control Requirements

#### 5.3.1 Principles
- **AC-01:** Access shall follow the principle of least privilege: each role receives only the permissions needed for its tasks.
- **AC-02:** Access control shall be enforced on the server for every request, not only hidden in the user interface.
- **AC-03:** Access shall be denied by default; permissions must be explicitly granted.
- **AC-04:** The system shall combine role-based access control (RBAC) with attribute-based rules (ABAC). The role sets the type of access, and attributes such as record ownership, company affiliation and supervisor assignment limit which records can be accessed.

#### 5.3.2 Permission Matrix

| Action | Student | Host Company | Workplace Supervisor | Academic Supervisor | Dept. Coordinator / Admin |
|---|---|---|---|---|---|
| Register / manage own account | Yes | Yes | Yes | Yes | Yes |
| View and edit own profile | Yes | Own company only | Own only | Own only | All profiles |
| Upload / replace own documents | Yes | No | No | No | No |
| View student CVs and documents | Own only | Only applicants to their listings | Only assigned students | Only assigned students | All |
| Post internship listings | No | Yes (own) | No | No | Approve / remove |
| Apply for listings | Yes | No | No | No | No |
| Accept / reject applicants | No | Own listings only | No | No | Override |
| Assign workplace supervisor | No | Yes (own placements) | No | No | Yes |
| Assign academic supervisor | No | No | No | No | Yes |
| Create / edit own logbook entries | Yes (own, until signed) | No | No | No | No |
| Sign logbook entries | No | No | Assigned students | Review / countersign (assigned students) | View only |
| Submit workplace assessment | No | No | Assigned students | No | View all |
| Submit academic grading | No | No | No | Assigned students | Finalise / view all |
| View analytics dashboards | No | Own listings summary | No | Assigned cohort | All |
| View audit logs | No | No | No | No | Yes |
| Create, suspend or delete users | No | No | No | No | Yes |

> **Note:** This matrix is a proposed baseline. Confirm details with the team (for example, who countersigns logbooks and how grading is finalised).

### 5.4 Authentication and Authorisation Requirements

- **AUTH-01:** Every user shall authenticate with a unique account before accessing protected features.
- **AUTH-02:** Passwords shall be stored only as salted hashes using a strong algorithm (bcrypt or Argon2). Plain-text passwords shall never be stored or logged.
- **AUTH-03:** Passwords shall be at least 8 characters long.
- **AUTH-04:** Accounts shall be temporarily locked after 5 consecutive failed login attempts.
- **AUTH-05:** Sessions shall expire after 30 minutes of inactivity.
- **AUTH-06:** Password reset shall use a single-use, time-limited link sent to the registered email address.
- **AUTH-07:** Host company, workplace supervisor and academic supervisor accounts shall be verified or approved by a department coordinator/administrator before gaining access to student data.
- **AUTH-08:** Authorisation shall be role-based (RBAC), extended with attribute checks (ABAC) as stated in AC-04.
- **AUTH-09:** Users shall not be able to access another user's records by changing identifiers in a URL or request.

### 5.5 Protection of Uploaded Documents, Logbooks and Student Information

- **DOC-01:** All data in transit shall be encrypted using TLS 1.2 or higher.
- **DOC-02:** Uploaded documents and personal data shall be encrypted at rest.
- **DOC-03:** Uploads shall be restricted to approved file types (PDF, DOCX) and a maximum size of 5 MB.
- **DOC-04:** Uploaded files shall be checked for type and scanned for malicious content before being stored.
- **DOC-05:** Documents shall be stored outside the public web directory and served only through authorised, access-checked requests.
- **DOC-06:** Document links shall not be publicly guessable and shall expire or require authentication.
- **DOC-07:** Student documents and logbooks shall be visible only to the roles and individuals permitted in the access matrix (Section 5.3.2).
- **DOC-08:** Once a logbook entry is signed, it shall not be editable. Any correction shall create a new, traceable entry.
- **DOC-09:** Personal data shall be retained only as long as needed for the programme, then archived or deleted according to a retention policy agreed with the department.
- **DOC-10:** Regular backups shall be taken and stored securely, with access restricted to administrators.

### 5.6 Auditability and Accountability

- **AUD-01:** The system shall log security-relevant events: logins (successful and failed), logouts, password changes, document uploads, views and downloads, application status changes, placement decisions, logbook signing, assessment and grade submissions, role or permission changes, and account creation, suspension or deletion.
- **AUD-02:** Each log entry shall record the user ID, role, action, affected record, timestamp and outcome.
- **AUD-03:** Audit logs shall be tamper-resistant: they cannot be edited or deleted through the application, and they are visible only to department coordinators/administrators.
- **AUD-04:** Audit logs shall be retained for at least 12 months.
- **AUD-05:** Logs shall not contain passwords or full document contents.

### 5.7 Secure Development and Verification Requirements

- **SDV-01:** Every pull request shall pass automated static application security testing (SAST) in the CI pipeline.
- **SDV-02:** Dependencies shall be checked for known vulnerabilities (software composition analysis, SCA) in CI.
- **SDV-03:** Repositories shall be scanned for committed secrets (passwords, API keys, tokens). Secrets shall be kept in environment configuration, never in source code.
- **SDV-04:** Threats shall be analysed using STRIDE and recorded in THREAT_MODEL.md, and the mitigations shall trace back to the requirements in this document.

### 5.8 Data Protection Requirements (Ghana Data Protection Act, 2012, Act 843)

The platform processes personal data of students and staff, so it shall support the principles of Act 843:

- **DP-01 (Lawful and fair processing / consent):** The system shall obtain and record the user's consent, with a clear privacy notice, before collecting personal data.
- **DP-02 (Purpose specification and minimality):** Only data needed for placement, logbook tracking and assessment shall be collected, and it shall be used only for that purpose.
- **DP-03 (Data-subject rights):** Users shall be able to view and request correction or deletion of their personal data. Requests shall be handled within 30 days.
- **DP-04 (Security safeguards):** Appropriate technical and organisational measures (Sections 5.4 to 5.7) shall protect personal data against loss, unauthorised access and disclosure.
- **DP-05 (Disclosure to third parties):** Student data shall be shared with a company only for opportunities the student has applied to.
- **DP-06 (Breach handling):** A documented procedure shall exist for detecting, recording and reporting a personal-data breach to the affected users and the relevant authority.
- **DP-07 (Registration and accountability):** The institution or project owner shall confirm its obligations as a data controller under Act 843, including any registration with the Data Protection Commission.

> **Note:** Confirm the compliance obligations with the department or institution's data-protection contact before final sign-off.

### 5.9 Measurable Non-Functional Requirements (ISO/IEC 25010)

| ID | ISO 25010 Characteristic | Requirement | Measurable Target | Verification Method |
|---|---|---|---|---|
| NFR-SEC-01 | Security – Confidentiality | Role- and attribute-based access control on every protected endpoint | 100% of protected endpoints enforce role checks; unauthorised requests return HTTP 403 | Automated permission tests covering all five roles; 0 failures |
| NFR-SEC-02 | Security – Authenticity | Secure authentication | Passwords hashed with bcrypt/Argon2; minimum 8 characters; lockout after 5 failed attempts; session timeout at 30 min idle | Code review and security test cases; all pass |
| NFR-SEC-03 | Security – Confidentiality & Integrity | Protection of uploaded documents and data | TLS 1.2+ on 100% of connections; data encrypted at rest; only PDF/DOCX ≤ 5 MB accepted | Configuration inspection and upload tests (valid and invalid files) |
| NFR-SEC-04 | Security – Accountability | Audit logging | 100% of defined security events logged with user, time and action; logs retained ≥ 12 months | Log inspection during system testing; sample of events traced end to end |
| NFR-SEC-05 | Security – Integrity / Non-repudiation | Tamper-resistant audit trail and signed logbooks | 0 application paths that allow editing or deleting audit logs or signed logbook entries | Review and negative testing as a non-admin and as an admin |
| NFR-SEC-06 | Security – Integrity (secure development) | Automated security scanning in CI | 100% of pull requests run SAST, SCA and secret scans; merge blocked on high or critical findings; 0 unresolved high/critical findings at milestone | GitHub Actions run history and scan reports |
| NFR-PRI-01 | Compliance (Act 843) | Consent and data-subject rights | Consent recorded before 100% of personal-data collection; access/correction/deletion requests handled within 30 days | Walkthrough testing and compliance checklist review |

### 5.10 Verification Summary

| Area | Primary Method |
|---|---|
| Access control | Automated permission tests and manual penetration-style checks |
| Authentication | Code review, test cases, lockout and timeout tests |
| Document and logbook protection | Configuration inspection, upload tests, access tests |
| Auditability | Log inspection and traceability checks |
| Secure development | CI scan results (SAST, SCA, secrets) |
| Data protection | Checklist review against Act 843 principles |

### 5.11 Assumptions and Open Items

- The five roles and the permission matrix in Section 5.3.2 are proposed and require team confirmation.
- Numeric targets (password length, lockout threshold, timeout, retention) are reasonable defaults and may be adjusted by the team or department policy.
- Legal obligations under Act 843 should be confirmed with the institution's data-protection contact.
