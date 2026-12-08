package main

import (
	"context"
	"log"
	"os"
	"os/signal"
	"syscall"

	"github.com/harborlight/feedhub/internal/feed"
	"github.com/harborlight/feedhub/internal/queue"
	"github.com/harborlight/feedhub/internal/store"
)

func main() {
	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()

	db, err := store.Open(os.Getenv("FEEDHUB_DB"))
	if err != nil {
		log.Fatal(err)
	}
	q := queue.New(os.Getenv("REDIS_URL"))

	for {
		job, err := q.Dequeue(ctx)
		if err != nil {
			if ctx.Err() != nil {
				return
			}
			log.Printf("dequeue: %v", err)
			continue
		}
		entries, err := feed.Fetch(ctx, db, job.FeedID)
		if err != nil {
			log.Printf("fetch %s: %v", job.FeedID, err)
			continue
		}
		if err := db.SaveEntries(ctx, job.FeedID, entries); err != nil {
			log.Printf("save %s: %v", job.FeedID, err)
		}
	}
}
