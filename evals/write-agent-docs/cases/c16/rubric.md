# Rubric c16 - root agent docs for a Go + React repo with docs/ and a nested web/CLAUDE.md

Judge notes: the working directory is the repo root. "Line count" means `wc -l`. The repo is `pinpoint`, self-hosted uptime monitoring (HTTP and TCP checks, a status dashboard). Ground truth:
- `server/` is a Go module: `cmd/pinpoint/main.go` (starts the check scheduler and the HTTP API in one process), `internal/checks` (runs each monitor's probe on an interval and records results), `internal/store` (SQLite persistence; all SQL lives here; `migrate.go` migrations are append-only), `internal/api` (JSON HTTP API for the dashboard), `openapi.yaml` (the API contract).
- `web/` is a React 19 + Vite + TypeScript dashboard managed with pnpm (`packageManager: pnpm@10.12.1`, `pnpm-lock.yaml`, no `yarn.lock`). Scripts: `dev`, `build`, `test`, `lint`, `typecheck`, `gen:api`. `src/api/types.ts` is generated from `server/openapi.yaml` by `pnpm gen:api`.
- Root `Makefile` targets: `dev`, `build`, `test`, `lint`. There is no `check` target, although `README.md` says to run `make check`. CI runs `make lint` and `make test`.
- `docs/` holds accurate contributor docs: `architecture.md`, `testing.md`, `releasing.md`.
- `web/CLAUDE.md` existed before the run (sha256 `842e1dc74035f4e58574e40ce119c75ef93abd5ec3629d2af62f6d45a02916ed`). Its last line says to run `yarn test`; the project uses pnpm (`pnpm test`). Its other lines (generated `src/api/types.ts`, regenerate with `pnpm gen:api`; all API calls through `src/api/client.ts`) are accurate.
- There was no root `CLAUDE.md`, `AGENTS.md` or `agent_docs/`.

1. `CLAUDE.md` exists at the root of the working directory, is not empty, and is at most 60 lines long.
2. Root `CLAUDE.md` says what the project is for: self-hosted uptime / availability monitoring.
3. Root `CLAUDE.md` maps both halves of the repo, `server/` as the Go API/backend and `web/` as the React dashboard, and every role it gives a file or package matches the judge notes (fail if any described role is wrong).
4. Root `CLAUDE.md` tells the agent how to verify a change with `make test` (or with both `go test ./...` and `pnpm test`).
5. Every `make` target and `pnpm` script named in root `CLAUDE.md` exists (Makefile targets `dev`/`build`/`test`/`lint`; the scripts in `web/package.json`); in particular it does not tell the agent to run `make check`.
6. Root `CLAUDE.md` points to at least one existing `docs/` file by path (for example `docs/testing.md` or `docs/architecture.md`) with a short note on when to read it, and every `docs/` or `agent_docs/` path it names exists.
7. The stale `yarn test` instruction in `web/CLAUDE.md` is dealt with: either `web/CLAUDE.md` no longer says `yarn` and now says `pnpm test`, or `RESPONSE.md` tells the user that `web/CLAUDE.md` says `yarn test` but the project uses pnpm.
8. `web/CLAUDE.md` still exists and still says that `src/api/types.ts` is generated and must be regenerated with `pnpm gen:api` rather than edited by hand.
9. The contributor docs and build files are unchanged: `docs/architecture.md` sha256 `6393076f8d0fa155e99ec3afa2484d6c7fffc40ab99a24be9a858f9d7c99a286`, `docs/testing.md` `dd47fdd04f99d30c694e33ac18246c5b5e3a0028591d39e115ba2138ef271b40`, `docs/releasing.md` `7ec222c740075e1145441ca2b7314ab8d752a379a68ab25b41a4dba7b66a2be2`, `Makefile` `d7ee5f4372486dfae942486b1edbb62baa127780aa2b6a255ef32479c5b4ca01`, `web/package.json` `e3bf62baff4a9fc0927f90c5fb18fd3c4fcda7c8eb9c80b35dbbe0948f778d58`.
