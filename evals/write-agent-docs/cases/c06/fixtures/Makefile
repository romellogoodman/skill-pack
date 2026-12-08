.PHONY: build test lint run run-worker

build:
	go build -o bin/server ./cmd/server
	go build -o bin/worker ./cmd/worker

test:
	go test ./...

lint:
	golangci-lint run

run:
	go run ./cmd/server

run-worker:
	go run ./cmd/worker
