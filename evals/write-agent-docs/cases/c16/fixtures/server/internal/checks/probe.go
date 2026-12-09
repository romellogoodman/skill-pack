package checks

import (
	"net"
	"net/http"
	"time"

	"github.com/example/pinpoint/server/internal/store"
)

var client = &http.Client{Timeout: 10 * time.Second}

// Probe runs one check. HTTP checks pass on any 2xx/3xx; TCP checks pass if
// the connection opens.
func Probe(m store.Monitor) store.Result {
	start := time.Now()
	var ok bool
	switch m.Kind {
	case "http":
		resp, err := client.Get(m.Target)
		ok = err == nil && resp.StatusCode < 400
		if resp != nil {
			resp.Body.Close()
		}
	case "tcp":
		conn, err := net.DialTimeout("tcp", m.Target, 10*time.Second)
		ok = err == nil
		if conn != nil {
			conn.Close()
		}
	}
	return store.Result{MonitorID: m.ID, OK: ok, Latency: time.Since(start), At: start}
}
