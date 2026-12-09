.PHONY: dev build test lint

dev:
	cd server && go run ./cmd/pinpoint --dev & cd web && pnpm dev

build:
	cd server && go build -o ../bin/pinpoint ./cmd/pinpoint
	cd web && pnpm build

test:
	cd server && go test ./...
	cd web && pnpm test

lint:
	cd server && go vet ./... && staticcheck ./...
	cd web && pnpm lint
