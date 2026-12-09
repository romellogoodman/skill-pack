# Testing

- `make test` runs the Go tests and the web tests.
- Go: `cd server && go test ./...`. Probe tests use `httptest` servers; never hit real hosts from tests.
- Web: `cd web && pnpm test` (Vitest). Mock `fetch`; don't depend on a running API.
- `make lint` runs `go vet`, `staticcheck` and ESLint. CI runs `make lint` and `make test`.
