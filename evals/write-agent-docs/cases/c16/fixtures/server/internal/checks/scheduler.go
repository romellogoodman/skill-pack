// Package checks runs the configured probes on an interval and records results.
package checks

import (
	"log"
	"time"

	"github.com/example/pinpoint/server/internal/store"
)

type Scheduler struct {
	db       *store.DB
	interval time.Duration
}

func NewScheduler(db *store.DB, interval time.Duration) *Scheduler {
	return &Scheduler{db: db, interval: interval}
}

func (s *Scheduler) Run() {
	t := time.NewTicker(s.interval)
	defer t.Stop()
	for range t.C {
		monitors, err := s.db.Monitors()
		if err != nil {
			log.Printf("load monitors: %v", err)
			continue
		}
		for _, m := range monitors {
			res := Probe(m)
			if err := s.db.RecordResult(res); err != nil {
				log.Printf("record result for %d: %v", m.ID, err)
			}
		}
	}
}
