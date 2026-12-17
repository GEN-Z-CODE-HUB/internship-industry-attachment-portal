
# System Availability Estimate

| Document Information | Details                                                                                                                                                                                        |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Issue                | #27 — M2-06: Research and Estimate System Availability                                                                                                                                        |
| Milestone            | M2 — Architecture                                                                                                                                                                             |
| Version              | 1.0                                                                                                                                                                                            |
| Status               | Draft — Pending Team Review                                                                                                                                                                   |
| Related Documents    | `docs/architecture/context-map.md`, `docs/architecture/c4-level-2.md`, `docs/architecture/c4-level-3.md`, `docs/architecture/quality-attribute-scenarios.md`, `docs/requirements.md` |

---

## 1. Purpose

This document estimates the expected availability of the proposed Internship and Industrial Attachment Portal, identifies the major components and dependencies that affect availability, and defines the acceptable downtime for the agreed service target.

The estimate is based on the existing architecture and non-functional requirements. It is a planning estimate, not a guarantee of real-world availability.

## 2. Availability Concepts

**Availability** is the proportion of an agreed measurement period during which a service is usable:

```text
Availability (%) = (Total time - Downtime) / Total time × 100
```

Availability is affected by:

- Planned maintenance.
- Software or infrastructure failures.
- Database and storage failures.
- Authentication and network outages.
- External service outages.
- Recovery time after an incident.
- Monitoring and operator response time.

**Unplanned downtime** excludes maintenance that is pre-notified and performed outside the agreed measurement window. It includes incidents caused by application faults, hosting failures, data-service failures, network incidents, and dependencies.

## 3. Availability Target

The proposed availability target is **99.5% during university operating hours**:

- **Measurement period:** Monday–Friday, 08:00–18:00 GMT.
- **Monthly target:** At least 99.5% availability.
- **Weekly operating time:** 50 hours.
- **Monthly operating time:** Approximately 217 hours.

This target is justified because it:

- Matches NFR-02 in `docs/requirements.md`.
- Provides a realistic objective for a planning-stage academic system.
- Protects access during the hours when students, supervisors, companies, and administrators are most likely to use the portal.
- Allows limited recovery time without treating the service as continuously available.
- Avoids promising the additional redundancy and operational investment associated with 99.9% or higher service levels.

The 99.5% target does not represent a guarantee from a hosting or cloud provider until the selected provider and service-level agreement have been confirmed.

## 4. Downtime Allowance

### 4.1 Monthly Calculation

The standard month has:

```text
30 days × 24 hours = 720 hours
```

For a 99.5% target:

```text
Downtime allowance = 720 × (1 - 0.995)
                   = 720 × 0.005
                   = 3.6 hours per month
```

However, NFR-02 measures availability only during university operating hours.

The approximate monthly operating period is:

```text
5 days/week × 10 hours/day × 4.33 weeks/month
= 216.5 hours/month
```

Therefore, downtime allowed during university operating hours is:

```text
216.5 × (1 - 0.995)
= 216.5 × 0.005
= 1.0825 hours
≈ 65 minutes per month
```

A practical estimate is therefore:

| Measurement Basis          |              Total Time |         Maximum Downtime |
| -------------------------- | ----------------------: | -----------------------: |
| Calendar month             |               720 hours |              216 minutes |
| University operating hours | Approximately 217 hours | Approximately 65 minutes |
| One operating week         |                50 hours | Approximately 15 minutes |

For planning and incident budgeting, the team should use **approximately 65 minutes of allowed unplanned downtime per month**.

## 5. Measurement Method

The target will be measured using automated availability monitoring.

### 5.1 Measurement Window

A monthly measurement period shall cover only Monday–Friday from 08:00–18:00 GMT. Measurement outside this window shall be recorded separately but excluded from the formal availability calculation.

Planned maintenance shall only be excluded if:

- It is scheduled outside the core operating hours.
- It is announced to users in advance.
- Its window and reason are recorded.

Where planned maintenance occurs during measured hours, its duration shall be included unless the team formally defines a separate maintenance policy.

### 5.2 Availability Check

The monitoring system should:

- Request the `/health` endpoint every five minutes.
- Verify that it returns HTTP 200.
- Record response times and failed checks.
- Repeat checks from at least one external monitoring location.
- Alert the team after a sustained failure threshold, such as two consecutive failed checks.
- Store monitoring evidence for monthly reporting.

### 5.3 Availability Formula

```text
Availability =
  (Measured operating minutes - confirmed unplanned downtime minutes)
  / Measured operating minutes × 100
```

A service may be considered unavailable for a check interval when the `/health` endpoint cannot demonstrate that the application and its critical dependencies are operational.

Availability reports should record:

- Measurement period.
- Total monitored minutes.
- Failed minutes.
- Planned maintenance minutes.
- Unplanned downtime incidents.
- Incident start and recovery times.
- Known external dependency incidents.
- Availability percentage.

## 6. Critical Components

| Component                                   | Availability Importance | Potential Impact                                                                        |
| ------------------------------------------- | ----------------------- | --------------------------------------------------------------------------------------- |
| React web application                       | High                    | Users cannot access the portal interface.                                               |
| FastAPI API                                 | Critical                | All portal operations become unavailable or fail.                                       |
| PostgreSQL database                         | Critical                | Authentication and authoritative business data become unavailable.                      |
| Authentication and authorization components | Critical                | Users cannot sign in or access protected operations.                                    |
| Redis broker/cache                          | High                    | Background jobs or cached operations may fail.                                          |
| Celery workers                              | Medium to high          | Notifications and report-generation tasks may stop.                                     |
| Document storage                            | High                    | Users cannot upload or retrieve documents.                                              |
| Network and load balancer                   | Critical                | Requests cannot reach the application.                                                  |
| Container runtime and hosting environment   | Critical                | API and database services may stop or become unreachable.                               |
| Health monitoring                           | High                    | Failures may not be detected or reported promptly.                                      |
| Backup storage                              | Critical for recovery   | Data may not be recoverable after a destructive failure.                                |
| CI/CD and deployment system                 | Medium                  | Recovery and deployment may be delayed, although existing service may remain available. |

## 7. External Dependencies

The following external dependencies are proposed or unconfirmed unless marked otherwise:

| Dependency                            | Criticality | Failure Effect                                                        | Status              |
| ------------------------------------- | ----------- | --------------------------------------------------------------------- | ------------------- |
| University SSO or identity provider   | High        | Login and account access may fail.                                    | Unconfirmed         |
| Email/SMS notification provider       | Medium      | Workflow notifications may be delayed or lost.                        | Unconfirmed         |
| External document/object storage      | High        | Document upload and retrieval may fail.                               | Unconfirmed         |
| University Student Information System | Medium      | Student-record synchronisation may fail.                              | Unconfirmed         |
| DNS provider                          | Critical    | Users may be unable to resolve the portal address.                    | Proposed dependency |
| TLS certificate service/provider      | High        | Secure HTTPS access may fail.                                         | Proposed dependency |
| Hosting platform                      | Critical    | Application, database, networking, or storage may become unavailable. | To be confirmed     |
| Monitoring provider                   | High        | Incidents may be undetected or alerts may be delayed.                 | To be confirmed     |

External dependencies should not be recorded as zero-risk merely because they are not owned by the project team.

## 8. Failure Scenarios

| Scenario                            | Likelihood    | Impact                                           | Potential Response                                                                                  |
| ----------------------------------- | ------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| Application process crashes         | Medium        | Users cannot use API functions.                  | Restart containers, rollback a defective deployment, and inspect logs.                              |
| Database becomes unavailable        | Medium        | Authentication and data operations fail.         | Restart or fail over the database, preserve transactions, and restore from backup if required.      |
| Database data becomes corrupt       | Low           | Invalid or inconsistent records.                 | Stop writes, isolate the incident, restore a valid backup, and reconcile changes.                   |
| Deployment introduces a defect      | Medium        | One or more workflows fail.                      | Roll back the deployment and identify the faulty release.                                           |
| Redis or Celery becomes unavailable | Medium        | Background reports or notifications are delayed. | Restart workers, restore queue connectivity, and retry failed tasks safely.                         |
| Document-storage outage             | Low to medium | Upload/download workflows fail.                  | Pause document operations, retain metadata and retry instructions, or restore storage access.       |
| External notification outage        | Medium        | Alerts do not arrive.                            | Queue notifications and retry without sending duplicates.                                           |
| SSO outage                          | Low to medium | External-identity users cannot sign in.          | Use an agreed fallback identity process only if authorised and operationally secure.                |
| Hosting network failure             | Low           | Public portal access fails.                      | Escalate to the hosting provider and restore network or application routing.                        |
| DNS or TLS failure                  | Low           | The portal cannot be reached securely.           | Restore DNS or certificate configuration and verify HTTPS access.                                   |
| Disk or storage exhaustion          | Medium        | Database, logs, or uploads may fail.             | Increase storage capacity, archive or rotate logs, and protect primary data.                        |
| Excessive traffic or DDoS activity  | Low to medium | Slow or unavailable portal responses.            | Apply rate limiting, scaling controls, caching, or hosting-provider protection.                     |
| Operator misconfiguration           | Medium        | Partial or complete service disruption.          | Review changes, roll back configuration, restrict privileged access, and improve deployment review. |

## 9. Recovery, Backup, and Redundancy Requirements

### 9.1 Recovery Targets

The project requirements define:

- **RPO:** No more than 24 hours.
- **RTO:** No more than 2 hours.

The database should use automated daily backups, and the team should store backup copies separately from the primary database. Backup completion and backup failures should be monitored.

### 9.2 Recovery Measures

The operational design should include:

- Automated PostgreSQL backups.
- Restricted and encrypted backup storage where supported.
- A documented database restoration runbook.
- Quarterly restore drills in a non-production environment.
- Application configuration outside source control.
- Container restart and deployment rollback procedures.
- Database connection and health monitoring.
- Notification and background-task retry policies.
- Idempotent task processing to avoid duplicate notifications or records.
- Documented incident ownership and escalation contacts.
- Evidence of successful restores and recovery-time tests.

### 9.3 Redundancy

Initial redundancy requirements should be proportionate to the 99.5% target:

- Run the application through a container orchestration or managed hosting mechanism that supports restart.
- Use managed PostgreSQL if it provides automated backup and recovery capabilities.
- Maintain service configuration for repeatable redeployment.
- Consider multiple application instances after capacity testing demonstrates that a single instance is not sufficient.
- Use separate storage or managed backup services where practical.
- Do not assume geographic redundancy unless the team approves and funds it.

The current architecture does not guarantee that every component has an automatic failover. Any redundant component must have verified health checks, routing, state consistency, and recovery procedures.

## 10. Monitoring and Alerting

Recommended monitoring coverage includes:

- Availability of `/health`.
- API error rates.
- Database connectivity.
- Database CPU, storage, memory, and connection usage.
- Application CPU and memory.
- Disk and storage capacity.
- Celery worker and Redis queue status.
- Backup success or failure.
- External notification delivery failures.
- Document-storage failures.
- HTTP latency and response status.
- Deployment and application restart events.

Minimum alert conditions:

- Two or more consecutive failed external health checks.
- Database connection failure.
- Backup failure.
- Worker or queue failure for a sustained period.
- Storage capacity below the agreed warning threshold.
- Sustained application CPU or memory stress.
- A significant increase in HTTP 5xx responses.

Alerts should identify:

- Affected service.
- Start time.
- Severity.
- Suspected component.
- Response owner.
- Runbook or next action.

## 11. Error Budget

For university operating hours:

```text
Allowed downtime per month ≈ 65 minutes
```

This is an operational planning budget, not a claim that every incident should consume it.

An error budget can help the team decide:

- Whether to continue feature deployment.
- Whether to pause changes after repeated incidents.
- Whether to invest in monitoring, redundancy, or testing.
- Whether to update the availability target after evidence is collected.

A team review may be required if:

- Monthly availability is below 99.5%.
- Two major incidents occur in a month.
- Recovery repeatedly exceeds the two-hour RTO.
- Backup restoration cannot meet the 24-hour RPO.

## 12. Assumptions

This estimate assumes:

- Core university operating hours are 08:00–18:00 GMT, Monday–Friday.
- Only unplanned downtime within the operating window is included in the formal availability calculation.
- The system is hosted on a supported cloud or institutional platform.
- PostgreSQL is the authoritative system of record.
- Automated database backups are available.
- The team can configure external monitoring.
- `/health` can verify application and critical dependency readiness.
- Celery and Redis failures are recoverable without corrupting PostgreSQL records.
- External notification, SSO, and SIS integrations are optional or unconfirmed.
- Availability is not affected by user-device or local internet availability.
- The team can respond to incidents during or shortly after working hours.
- The estimate is based on the proposed architecture, not a production measurement.
- Planned maintenance will follow an approved maintenance policy.

## 13. Limitations

This estimate has the following limitations:

- It is based on design assumptions rather than historical monitoring data.
- It does not include actual hosting-provider uptime history.
- It cannot verify that 99.5% is achievable until load and failure testing have been completed.
- It does not account for simultaneous or correlated component failures.
- The operating-hour timezone and working calendar may change.
- Partial outages may affect only a feature or role and may not reduce availability equally.
- It does not include university-network, user-network, or end-user device failures.
- Hosting failover, database replication, and geographical redundancy are not confirmed.
- RTO and RPO have not yet been demonstrated by restore tests.
- External identity and notification service availability is unknown.
- A backup exists only once restore integrity and restore time have been tested.

## 14. Team Review Items

The team should discuss:

1. Whether 99.5% during university operating hours is an appropriate target.
2. Whether the measurement period should include weekends or all calendar time.
3. Whether planned maintenance should be excluded.
4. Which failures count as partial or complete downtime.
5. The hosting platform's actual availability and support model.
6. Automatic restart and database-failover requirements.
7. Backup retention and storage policy.
8. Monitoring provider, alert channels, and incident ownership.
9. RTO and RPO restoration procedures.
10. Notification and worker retry limits.
11. Recovery ownership and escalation contacts.
12. Whether a 65-minute monthly operating-hour error budget is acceptable.

## 15. Acceptance Checklist

- [X] Availability target is stated and justified.
- [X] Measurement period is defined.
- [X] Downtime allowance is calculated.
- [X] Critical components and dependencies are identified.
- [X] Potential failure scenarios are documented.
- [X] Recovery and monitoring considerations are discussed.
- [X] Assumptions and limitations are stated.
- [ ] Document committed to `docs/architecture/availability-estimate.md`.
- [ ] Estimate presented to the team for discussion.
- [ ] Team decisions and review comments are recorded.

---

## 16. References

1. `docs/requirements.md` — NFR-02 and NFR-04.
2. `docs/architecture/context-map.md` — System context and external dependencies.
3. `docs/architecture/c4-level-2.md` — Container architecture.
4. `docs/architecture/c4-level-3.md` — Component architecture.
5. `docs/architecture/quality-attribute-scenarios.md` — Reliability and availability scenarios.
6. Google SRE — Service Level Objectives and availability tables.
7. Google SRE — Error budget and error budget policy concepts.
8. Carnegie Mellon University Software Engineering Institute — Availability and quality-attribute scenario research.
