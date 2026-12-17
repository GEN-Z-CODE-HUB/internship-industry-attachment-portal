# CAP Trade-offs and Consistency Decisions

| Document information | Details |
| --- | --- |
| Issue | #54 — M4-05: Document CP/AP trade-offs and consistency decisions |
| Status | Architecture decision for the containerised prototype; operational policies below describe required behaviour, not unimplemented runtime features |
| Related architecture | [C4 Level 3 component architecture](./c4-level-3.md) |

## 1. Purpose and current prototype

This document explains how the portal should behave when its API, database, broker, or worker is unavailable. It applies the CAP theorem to system behaviour and business operations; it does not classify PostgreSQL, Redis, or FastAPI as inherently “CP” or “AP”.

The current Compose prototype contains a FastAPI API and a single PostgreSQL service ([`docker-compose.yml`](../../docker-compose.yml)). Its only implemented API route is `GET /health` ([`main.py`](../../src/backend/app/main.py)); the endpoint reports HTTP 503 when PostgreSQL cannot be reached. The current backend dependencies and Compose configuration do not include Redis, Celery, business workflow routes, or a worker ([backend setup](../../src/backend/README.md)).

Redis and Celery are part of the target component architecture. The broker and worker policies below therefore define expected behaviour when those components are introduced; they are not claims that the current prototype already provides queues, retries, or business operations.

## 2. CAP theorem in this system

For a distributed data service, CAP describes the trade-off during a **network partition**—when communicating nodes cannot reliably exchange messages:

- **Consistency (C):** a read observes the latest successfully completed write, as if operations occurred atomically in one order. Here, this is the relevant strong-consistency goal for authoritative workflow decisions.
- **Availability (A):** every request reaching a non-failed node receives a response, even if the response cannot reflect the latest write.
- **Partition tolerance (P):** the service continues to operate despite lost or delayed communication between nodes.

When a partition occurs, a distributed service cannot guarantee both strong consistency and availability for every operation. It must either reject or defer operations that cannot be safely coordinated, or respond using potentially stale/conflicting state. A timeout is not proof that a write failed: the client may have lost the response after the server committed it.

CAP is not a general statement that a service is always “CP” or “AP”, and it does not by itself describe ordinary process crashes, storage failure, latency, or recovery. A single database instance is not a distributed replica set to which a CP/AP label can usefully be assigned. The decisions below concern how the portal behaves at component and operation boundaries, especially if replicas or multiple service instances are later deployed.

## 3. Authoritative workflow data: PostgreSQL

PostgreSQL is the authoritative store for applications, interview outcomes, and formal placements. Redis cache or broker contents must never override or replace those records.

These workflows require a consistent view of current business state:

- An application decision must use the current application and opportunity state.
- An interview outcome must be associated with the correct application and recorded as its own decision.
- A formal placement is a separate action. It must validate eligibility against current application and interview state and must not be inferred solely from an accepted application or a successful interview.
- Concurrent or retried requests must not create invalid or duplicate decisions. The implementation should use database transactions and appropriate constraints or idempotency controls.

The API must report a successful application, interview, or placement mutation only after its PostgreSQL transaction commits. If PostgreSQL is unreachable, the API must not confirm a mutation, substitute an unverified cache value, or accept an offline write for later reconciliation. Database-dependent reads and writes should fail explicitly (for example, with a service-unavailable response); clients may retry using an idempotency mechanism where the operation supports one. The prototype health endpoint already signals database unavailability with HTTP 503, but business-route behaviour remains to be implemented.

This is a **consistency-first** choice for authoritative decisions during a partition: operationally, it is CP-like for those operations because they are unavailable rather than accepted against stale or divergent state. The portal does not choose AP-style acceptance of conflicting application or placement decisions. This protects the integrity of placement records but reduces availability while the database or its network path is unavailable. It does not imply that PostgreSQL itself is inherently CP or that the current single PostgreSQL container has automatic failover or high availability.

If PostgreSQL replicas are added, decision-making reads must not use a lagging replica unless the business operation explicitly tolerates stale data. Read-after-write operations should use the primary or another mechanism that ensures the committed decision is visible. Any failover design must define how acknowledged writes, split-brain prevention, and recovery are handled before claiming equivalent consistency.

## 4. Asynchronous work: Redis and Celery

Redis is a supporting Celery broker, not the system of record. Celery workers execute asynchronous work such as notifications or report generation. A task being queued, running, or completed does not establish that an application or placement record exists; that state comes from PostgreSQL. The design does not label Redis “AP”: if the broker cannot accept a task, task submission is unavailable rather than acknowledged without evidence of acceptance. Deferring a safely optional task can preserve the core workflow, but is not a guarantee of broker availability or eventual delivery.

When Redis cannot be reached, the API must not return a response that claims a task was successfully queued. It should report enqueue failure explicitly. The handling of the associated business operation depends on whether the task is optional or required:

- If the task is ancillary (for example, a notification), a committed PostgreSQL decision may remain successful, while the response or operational status identifies that notification dispatch is pending or unavailable. The system must not imply delivery.
- If successful completion requires the task, the operation must not be reported as fully successful until the required work has been durably accepted. A transactional outbox is a suitable design when a database commit and eventual task publication must not be lost between separate systems.

Without an outbox or equivalent durable hand-off, writing a database row and publishing to Redis are two separate actions: either may succeed while the other fails. The application must handle this partial outcome deliberately rather than treating the pair as one atomic transaction. The current prototype does not implement an outbox.

Failure behaviour depends on which component is unavailable:

| Condition | Expected behaviour |
| --- | --- |
| Redis broker unavailable or unreachable from the API | Do not claim the task was queued. Return or record an explicit enqueue failure; continue an already-committed core workflow only when its business rules allow asynchronous work to be deferred. |
| Worker unavailable while Redis remains reachable | The broker may accept tasks, but processing is delayed. Report queue acceptance separately from completion, monitor backlog, and avoid promising a completion time. |
| Redis unavailable to a worker | The worker cannot reliably claim or acknowledge broker tasks until connectivity returns. Do not treat in-memory worker state as durable queue state. |
| Broker or worker recovers | Resume processing according to configured retry and retention policies. Make task handlers safe against duplicate delivery; do not assume exactly-once execution. |

Redis persistence, replication, acknowledgement, task expiry, retry limits, and dead-letter handling are deployment-specific and are not configured by the current prototype. A Redis failover may have different loss and consistency characteristics depending on those settings. No guarantee that every accepted task survives broker failure, or is executed exactly once, is made here. If a business-critical asynchronous action must not be lost, persist its intent durably (for example, in PostgreSQL via an outbox) and make processing idempotent.

## 5. Availability and consistency decisions

| Operation or component | Decision during dependency failure or partition | Trade-off |
| --- | --- | --- |
| Application, interview, or formal-placement read/write requiring PostgreSQL | Fail explicitly when authoritative state cannot be read or committed. Do not use stale data to authorize a decision. | Favors consistency over availability for consequential workflow state. |
| API health check | Report the API process and database dependency separately; the current `/health` endpoint returns 503 when PostgreSQL is unavailable. | Correctly prevents a live process with an unusable database from appearing fully ready. |
| Ancillary asynchronous notification | A committed workflow may continue only if notification is not a precondition; state clearly that dispatch is pending or failed. | Preserves core workflow availability while reducing notification availability. |
| Required asynchronous processing | Do not report full success until durable acceptance is established; use a durable hand-off if publication must follow a database commit. | Prevents success-shaped responses for work that was not accepted, at the cost of delaying completion. |
| Worker execution | Allow queued work to be delayed while workers are unavailable, subject to configured broker capacity and retention. | Core API operations can remain available, but asynchronous results may be late or absent. |

The portal does not promise that every component remains available through a partition. Where a request needs authoritative PostgreSQL state, rejecting it is preferable to making a potentially conflicting application or placement decision. Background processing is more tolerant of delay only when the task is safely deferrable and its intent is durably represented.

## 6. Failure response and recovery expectations

- Database-dependent operations must return a clear service error and must not report a committed result when no commit was confirmed.
- Queue submission failures must be distinguishable from successful queue acceptance and from task completion.
- A client timeout can leave the outcome unknown. Retries must not duplicate decisions; use idempotency keys, unique constraints, or an equivalent operation-specific safeguard.
- On recovery, clients may retry failed or unknown operations. Workers may retry tasks according to an explicit policy, and task handlers must tolerate duplicate attempts.
- Operators should monitor API/database health and, when deployed, broker connectivity, worker health, and queue backlog. Recovery procedures must not silently discard authoritative database records or represent an unprocessed task as complete.

These are behavioural requirements, not claims of automatic failover, guaranteed uptime, guaranteed message delivery, or exactly-once execution. Those properties require a separately designed and tested deployment, including recovery objectives, replication and durability settings, and operational procedures.
