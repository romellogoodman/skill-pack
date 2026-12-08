# feedhub

A self-hosted RSS reader backend: an HTTP API for subscribing to feeds, with
entries stored in SQLite.

## Stack

Go 1.23, standard-library `net/http`, SQLite via `modernc.org/sqlite` (no cgo).

## Map

This repo builds a single binary.

- `cmd/server/` - the only entry point: HTTP API on :8080, and it also fetches
  feeds in a background goroutine
- `internal/feed/` - download and parse a feed (gofeed)
- `internal/store/` - SQLite persistence; all SQL lives here

## Verify a change

- `make test` - `go test ./...`
- `make lint` - golangci-lint
- `make build` - must still compile

Handlers do not write SQL. Add a method to `internal/store` and call it.
