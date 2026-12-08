package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"

	"github.com/harborlight/feedhub/internal/queue"
	"github.com/harborlight/feedhub/internal/store"
)

func main() {
	db, err := store.Open(envOr("FEEDHUB_DB", "feedhub.db"))
	if err != nil {
		log.Fatal(err)
	}
	q := queue.New(os.Getenv("REDIS_URL"))

	mux := http.NewServeMux()
	mux.HandleFunc("GET /feeds", func(w http.ResponseWriter, r *http.Request) {
		feeds, err := db.ListFeeds(r.Context())
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		json.NewEncoder(w).Encode(feeds)
	})
	mux.HandleFunc("POST /feeds/{id}/refresh", func(w http.ResponseWriter, r *http.Request) {
		if err := q.Enqueue(r.Context(), queue.Job{FeedID: r.PathValue("id")}); err != nil {
			http.Error(w, err.Error(), http.StatusBadGateway)
			return
		}
		w.WriteHeader(http.StatusAccepted)
	})

	log.Fatal(http.ListenAndServe(":8080", mux))
}

func envOr(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
