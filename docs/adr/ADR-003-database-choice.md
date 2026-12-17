
# ADR-003: Database Technology and Persistence Approach

- **Status:** Approved
- **Date:** 2026-11-24
- **Issue:** #25 — M2-04: Research and Develop Architecture Decision Records
- **Decision owners:** Project team
- **Reviewers:** Kwame Mensah Anni, Michael Anarfo

## Context

The portal needs to maintain connected records for users and roles, companies, opportunities, applications, placements, supervisor assignments, logbooks, evaluations, and reporting. These records have relationships and access boundaries that must remain consistent. The requirements also call for traceable workflow changes and protection of personal information.

The repository README proposes PostgreSQL, while the requirements document identifies PostgreSQL as an assumption for the proposed backup and recovery target. Those references express a direction, not evidence that the database has been installed, tested, or approved. This ADR compares relational and document-oriented alternatives and recommends a persistence approach for team review.

### Decision drivers

- Referential integrity for related records.
- Transactions for application, placement, and review workflows.
- Flexible querying for dashboards and reports.
- Support for access-controlled data and auditability.
- Manageable local development, backups, and recovery.
- Team familiarity and availability of tooling.
- Avoiding a data model that makes core relationships difficult to enforce.

## Alternatives considered

| Alternative                              | Advantages                                                                                                                                                                                       | Disadvantages and risks                                                                                                                                                                                                                                                              |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **PostgreSQL relational database** | Supports relational tables, constraints, transactions, and joins useful for connected portal records and reporting. It also supports structured and semi-structured data where appropriate.      | Requires schema design and managed migrations. Poorly designed indexes or queries can affect performance. Backups, restore testing, access control, and operational configuration still need to be implemented.                                                                      |
| **MySQL relational database**      | Provides a mature relational database option with transactions, constraints, and broad tooling. It can support the portal’s connected records and common reporting needs.                       | The team would need to select and standardise on its tooling, SQL behaviour, migration approach, and operational setup. Switching database products later may require changes to queries, migrations, and operational procedures.                                                    |
| **MongoDB document database**      | Can store document-shaped records and may be useful when data has a naturally variable structure. Its document model can reduce the need to represent some embedded data across multiple tables. | The portal has many relationships and cross-record workflows. Modelling these consistently, enforcing integrity, and producing relational reports may require additional application-level rules or aggregation work. A document model is not automatically simpler for this domain. |

## Comparison

| Criterion                                  | PostgreSQL | MySQL    | MongoDB                                              |
| ------------------------------------------ | ---------- | -------- | ---------------------------------------------------- |
| Fit for connected portal records           | High       | High     | Requires careful modelling                           |
| Relational constraints and joins           | High       | High     | Different data model and query approach              |
| Transactions                               | Suitable   | Suitable | Supported, but design and operational choices differ |
| Relational reporting                       | High       | High     | May require additional aggregation or modelling      |
| Fit with the repository’s stated proposal | High       | Low      | Low                                                  |
| Ongoing schema and operational work        | Required   | Required | Required                                             |

This is a qualitative assessment based on the documented domain. No production workload benchmark, hosting decision, or database-specific performance test has been completed.

## Decision

**Recommend PostgreSQL as the primary database for the portal, using a relational schema for core business records and migrations for controlled schema changes.**

Use relational constraints and transactions for related records and workflows where appropriate. Store uploaded CVs and other files in a dedicated file-storage service or object store rather than treating the relational database as the default location for large file contents; the actual storage provider remains a separate decision. Use flexible or semi-structured database fields only when a specific requirement justifies them and the team documents how they will be validated and queried.

This recommendation aligns with the repository’s proposed database direction and the relational nature of the documented workflows. It remains subject to team review.

## Consequences

### Positive

- Relationships between core records can be represented and checked using relational constraints.
- Transactions can help preserve consistency across related workflow updates.
- Relational queries support operational and departmental reporting.
- A single primary database avoids introducing multiple persistence technologies before a need is demonstrated.

### Negative and trade-offs

- The team must design and maintain schemas and migration history.
- Changes to core data structures require migration planning and testing.
- Performance depends on suitable query design, indexes, and operational configuration; the database choice alone does not guarantee response-time targets.
- Backups and recovery are operational responsibilities and must be tested rather than assumed.

## Risks and mitigations

| Risk                                                                          | Mitigation                                                                                                                   |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Personal or application data is accessed by unauthorised users.               | Enforce application-level authorisation, minimise returned data, and test access boundaries for each role.                   |
| Schema changes cause data loss or downtime.                                   | Use reviewed migrations, test them against representative synthetic data, and document rollback or recovery procedures.      |
| Backups exist but cannot be restored successfully.                            | Document backup ownership and perform restore exercises in a non-production environment.                                     |
| Reporting queries become slow as records grow.                                | Measure representative queries, review query plans, and add indexes based on evidence.                                       |
| File uploads create unnecessary database growth or security exposure.         | Store file contents separately from core relational records and define authorised upload, retrieval, and retention controls. |
| The team selects a database without confirming hosting or course constraints. | Review deployment, hosting, team skills, and course requirements before accepting this ADR.                                  |

## Validation and review

The team run through this chekclist before changing the status to **Accepted:**

- [ ] Discuss PostgreSQL, MySQL, and MongoDB trade-offs with the team.
- [ ] Confirm database and hosting constraints with the project team.
- [ ] Agree on the migration and backup/restore approach.
- [ ] Confirm how files will be stored and access-controlled.
- [ ] Record reviewers, the discussion date, and any requested changes.
- [ ] Revise this ADR if the team selects another database technology.
