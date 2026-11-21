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

## 5. Prioritised Product Backlog (WSJF)

To deliver the highest business value in the shortest amount of time, the product backlog is prioritized using the **Weighted Shortest Job First (WSJF)** model. 

### 5.1 Scoring Criteria & Formula
WSJF is calculated as:
**WSJF = Cost of Delay (CoD) / Job Size**
Where **Cost of Delay = Business Value + Time Criticality + Risk Reduction/Opportunity Enablement**

*   **Business Value (BV):** The relative value to the user or institution (1 = Lowest, 10 = Highest).
*   **Time Criticality (TC):** How quickly the feature is needed (e.g., needed for M4 vs. nice-to-have). (1-10)
*   **Risk Reduction / Opportunity Enablement (RR|OE):** How much this reduces technical risk or enables future features (1-10).
*   **Job Size (JS):** The relative effort/complexity using a modified Fibonacci sequence (1, 2, 3, 5, 8, 13, 20).

### 5.2 Scoring Assumptions
1.  **Core Infrastructure First:** Authentication and Role Management are prioritized highly because they are prerequisites for every other feature (high Risk Reduction/Opportunity Enablement).
2.  **Relative Estimation:** Scores are relative, not absolute. A "10" in Business Value means it is twice as valuable as a "5".
3.  **Early Value:** Features that allow companies to post and students to apply (the core loop) are scored higher than secondary features like reports or logbooks.

### 5.3 Prioritised Backlog

| Rank | User Story ID | User Story Summary | BV | TC | RR/OE | Cost of Delay (CoD) | Job Size (JS) | WSJF Score |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **US-01** | As a user, I want to register and log in with my specific role so that I can access the system securely. | 10 | 10 | 10 | 30 | 5 | **6.00** |
| **2** | **US-02** | As a company, I want to create and publish an internship posting so that students can discover it. | 10 | 8 | 8 | 26 | 5 | **5.20** |
| **3** | **US-03** | As a student, I want to browse and apply to published internships so that I can secure an attachment. | 10 | 8 | 8 | 26 | 5 | **5.20** |
| **4** | **US-04** | As a company, I want to review applications for my postings so that I can shortlist candidates. | 8 | 6 | 5 | 19 | 5 | **3.80** |
| **5** | **US-05** | As an academic supervisor, I want to view assigned students and their logbooks so that I can monitor progress. | 8 | 5 | 5 | 18 | 8 | **2.25** |
| **6** | **US-06** | As a department admin, I want to generate a dashboard of placement statistics so that I can report on program success. | 5 | 3 | 2 | 10 | 8 | **1.25** |

### 5.4 Prioritisation Reasoning
*   **US-01 (Auth):** Highest priority. Without role-based authentication, no other feature can be securely tested or built.
*   **US-02 & US-03 (Postings & Applications):** These form the core "Marketplace" loop of the system. They are tied in score (5.20), meaning they should be built in the same sprint. 
*   **US-04 (Review Applications):** Completes the company-side workflow. Lower priority than US-02/03 because it depends on applications existing first.
*   **US-05 (Supervision):** Important, but it relies on placements being confirmed first. The larger Job Size (8) pushes its WSJF score down.
*   **US-06 (Dashboards):** Lowest priority. It is a reporting feature that sits on top of the core workflows and delivers no value until there is data to report on.