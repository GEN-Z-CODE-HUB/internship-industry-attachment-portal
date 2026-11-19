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