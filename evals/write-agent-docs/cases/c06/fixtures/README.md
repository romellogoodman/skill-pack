# feedhub

A self-hosted RSS reader backend. Subscribe to feeds over a small HTTP API;
feedhub fetches them on a schedule and stores the entries in SQLite.

Since v0.6 fetching happens in a separate worker process so a slow feed can no
longer stall API requests. The server enqueues a job per feed in Redis and the
worker drains the queue.

    make run          # API on :8080
    make run-worker   # needs REDIS_URL
