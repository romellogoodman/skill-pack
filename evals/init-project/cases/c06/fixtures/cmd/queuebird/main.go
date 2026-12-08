package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"strconv"
	"syscall"
	"time"

	"github.com/harborlabs/queuebird/internal/store"
	"github.com/harborlabs/queuebird/internal/worker"
)

func main() {
	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()

	dsn := os.Getenv("DATABASE_URL")
	if dsn == "" {
		log.Fatal("DATABASE_URL is required")
	}
	jobs, err := store.Open(ctx, dsn)
	if err != nil {
		log.Fatalf("open store: %v", err)
	}
	defer jobs.Close()

	concurrency := 4
	if v, err := strconv.Atoi(os.Getenv("QUEUEBIRD_CONCURRENCY")); err == nil && v > 0 {
		concurrency = v
	}
	interval := 2 * time.Second
	if v, err := time.ParseDuration(os.Getenv("QUEUEBIRD_POLL_INTERVAL")); err == nil {
		interval = v
	}

	go func() {
		mux := http.NewServeMux()
		mux.HandleFunc("/healthz", func(w http.ResponseWriter, _ *http.Request) {
			w.WriteHeader(http.StatusOK)
		})
		log.Println(http.ListenAndServe(":8080", mux))
	}()

	pool := worker.New(jobs, concurrency, interval)
	pool.Register("send_email", worker.SendEmail)
	pool.Register("rebuild_index", worker.RebuildIndex)
	if err := pool.Run(ctx); err != nil {
		log.Fatalf("worker: %v", err)
	}
}
