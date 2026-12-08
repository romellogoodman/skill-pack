BIN := bin/queuebird

.PHONY: run test lint build image

run:
	go run ./cmd/queuebird

test:
	go test -race ./...

lint:
	go vet ./...
	staticcheck ./...

build:
	go build -o $(BIN) ./cmd/queuebird

image:
	docker build -f deploy/Dockerfile -t queuebird:dev .
