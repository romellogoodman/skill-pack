// Package api is the JSON HTTP API consumed by the web dashboard.
package api

import (
	"encoding/json"
	"net/http"

	"github.com/example/pinpoint/server/internal/store"
)

func Router(db *store.DB, dev bool) http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/monitors", func(w http.ResponseWriter, r *http.Request) {
		monitors, err := db.Monitors()
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(monitors)
	})
	if dev {
		return withDevCORS(mux)
	}
	return mux
}

func withDevCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "http://localhost:5173")
		next.ServeHTTP(w, r)
	})
}
