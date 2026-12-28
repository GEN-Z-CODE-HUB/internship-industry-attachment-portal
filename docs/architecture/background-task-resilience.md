# Background Task Resilience

The backend runs asynchronous work in a Celery worker with Redis as its broker.
The prototype uses bounded exponential retry for failures that a task explicitly
classifies as transient:

- A task can retry at most three times after its initial attempt.
- Retry delays grow exponentially from one second and are capped at 60 seconds.
- Jitter is disabled in this prototype so retry timing is deterministic.
- Permanent task errors and other unclassified exceptions are not retried.
- Celery acknowledges tasks after completion. Tasks must be safe to execute
  more than once, including when a broker acknowledgement is lost.

The `process_demo_notification` task demonstrates this policy. It validates its
input and returns a stable result keyed by `notification_id`; it deliberately
does not send email/SMS or write business records. When a real delivery provider
is integrated, pass that stable ID as the provider's idempotency key (or enforce
a unique database constraint) so redelivery cannot create duplicate effects.
Do not use Redis as the authoritative store for business data.

If Redis is unavailable, the worker logs broker connection failures and
reconnects according to Celery's connection retry policy. Publishing a task
fails with a broker connection error if Redis cannot accept it; callers must
surface that failure and must not report the task as queued. Redis recovery
allows the worker to resume consuming queued tasks. Retries for task execution
are separate from retries for connecting to Redis.

The automated task tests use Celery's in-memory broker and do not require Redis.
For a local Redis-backed worker, start the Compose stack and run:

```sh
docker compose exec worker celery -A app.celery_app:celery_app inspect ping
```

Run the backend tests from `src/backend` with `python -m pytest tests`.
