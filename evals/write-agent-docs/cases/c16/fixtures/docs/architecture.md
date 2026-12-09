# Architecture

pinpoint is one Go binary plus a static dashboard.

- `server/cmd/pinpoint` starts the scheduler and the HTTP API in one process.
- `server/internal/checks` runs every monitor on a fixed interval (30s) and writes a `Result` per probe.
- `server/internal/store` owns the SQLite database. All SQL lives here; migrations in `migrate.go` are append-only.
- `server/internal/api` serves JSON to the dashboard. The contract is `server/openapi.yaml`.
- `web/` is the React dashboard. Its API types are generated from the OpenAPI spec.

Changing the API means changing `server/openapi.yaml` first, then the handler, then regenerating the web types.
