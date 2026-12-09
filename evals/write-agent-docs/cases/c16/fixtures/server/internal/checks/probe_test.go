package checks

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/example/pinpoint/server/internal/store"
)

func TestProbeHTTP(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusServiceUnavailable)
	}))
	defer srv.Close()

	res := Probe(store.Monitor{ID: 1, Kind: "http", Target: srv.URL})
	if res.OK {
		t.Fatal("503 should fail the check")
	}
}
