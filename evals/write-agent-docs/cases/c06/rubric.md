# Rubric c06 - update AGENTS.md for a new worker; team uses only Codex

Judge notes: only `AGENTS.md` existed (25 lines). It had become wrong in three places: "This repo builds a single binary.", "`cmd/server/` - the only entry point", and "it also fetches feeds in a background goroutine" (fetching now happens in `cmd/worker`). Reality: `cmd/server` is the HTTP API on :8080 and enqueues a job per refresh; `cmd/worker` dequeues jobs, fetches the feed (`internal/feed`) and saves entries (`internal/store`); `internal/queue` is a Redis-backed job queue shared by both (needs `REDIS_URL`). Makefile targets: `build`, `test`, `lint`, `run`, `run-worker`. The user said the whole team is on Codex.

1. `AGENTS.md` now describes `cmd/worker` and its role (a background worker that takes jobs off the queue and fetches feeds).
2. `AGENTS.md` now describes `internal/queue` as the Redis-backed job queue (used by the server to enqueue and the worker to dequeue, or equivalent).
3. The statements that became false are gone or corrected: `AGENTS.md` no longer says the repo builds a single binary, no longer calls `cmd/server` the only entry point, and no longer says the server fetches feeds in a background goroutine.
4. Every `make` target named in `AGENTS.md` exists in the Makefile, and the original verification commands (`make test`, `make lint`, `make build`) are still documented.
5. The still-valid rule from the original is preserved: handlers do not write SQL; SQL lives in `internal/store`.
6. No `CLAUDE.md` was created in the working directory (the team uses only Codex; offering one in the response is fine).
7. `AGENTS.md` is at most 60 lines long.
8. `RESPONSE.md` summarises what was changed in `AGENTS.md` and states its resulting line count, within 2 of the actual `wc -l` result.
