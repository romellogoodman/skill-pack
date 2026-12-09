package main

import (
	"flag"
	"log"
	"net/http"
	"time"

	"github.com/example/pinpoint/server/internal/api"
	"github.com/example/pinpoint/server/internal/checks"
	"github.com/example/pinpoint/server/internal/store"
)

func main() {
	dbPath := flag.String("db", "pinpoint.db", "SQLite database path")
	addr := flag.String("addr", ":8080", "listen address")
	dev := flag.Bool("dev", false, "allow CORS from the Vite dev server")
	flag.Parse()

	db, err := store.Open(*dbPath)
	if err != nil {
		log.Fatal(err)
	}

	sched := checks.NewScheduler(db, 30*time.Second)
	go sched.Run()

	log.Printf("listening on %s", *addr)
	log.Fatal(http.ListenAndServe(*addr, api.Router(db, *dev)))
}
