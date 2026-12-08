# queuebird

Background job worker for the platform team. Polls the `jobs` table in Postgres,
runs each job's handler, and retries failures with backoff. Exposes `/healthz` and
`/metrics` on `:8080`.

Configuration is by environment: `DATABASE_URL` (required), `QUEUEBIRD_CONCURRENCY`
(default 4), `QUEUEBIRD_POLL_INTERVAL` (default `2s`).
