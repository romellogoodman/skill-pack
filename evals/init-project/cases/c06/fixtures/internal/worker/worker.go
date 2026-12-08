// Package worker runs claimed jobs through their registered handlers.
package worker

import (
	"context"
	"fmt"
	"sync"
	"time"

	"github.com/harborlabs/queuebird/internal/store"
)

type Handler func(ctx context.Context, payload []byte) error

type Queue interface {
	Claim(ctx context.Context) (*store.Job, error)
	Finish(ctx context.Context, id int64) error
	Retry(ctx context.Context, id int64, after time.Duration) error
}

type Pool struct {
	queue       Queue
	concurrency int
	interval    time.Duration
	handlers    map[string]Handler
}

func New(queue Queue, concurrency int, interval time.Duration) *Pool {
	return &Pool{queue: queue, concurrency: concurrency, interval: interval, handlers: map[string]Handler{}}
}

func (p *Pool) Register(kind string, h Handler) { p.handlers[kind] = h }

// Backoff is the delay before attempt n+1: 5s, 20s, 45s, ... capped at 10 minutes.
func Backoff(attempts int) time.Duration {
	d := time.Duration(attempts*attempts) * 5 * time.Second
	if d > 10*time.Minute {
		return 10 * time.Minute
	}
	return d
}

func (p *Pool) Run(ctx context.Context) error {
	var wg sync.WaitGroup
	for i := 0; i < p.concurrency; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			ticker := time.NewTicker(p.interval)
			defer ticker.Stop()
			for {
				select {
				case <-ctx.Done():
					return
				case <-ticker.C:
					p.runOne(ctx)
				}
			}
		}()
	}
	wg.Wait()
	return nil
}

func (p *Pool) runOne(ctx context.Context) {
	job, err := p.queue.Claim(ctx)
	if err != nil || job == nil {
		return
	}
	handler, ok := p.handlers[job.Kind]
	if !ok {
		err = fmt.Errorf("no handler for %q", job.Kind)
	} else {
		err = handler(ctx, job.Payload)
	}
	if err != nil {
		_ = p.queue.Retry(ctx, job.ID, Backoff(job.Attempts))
		return
	}
	_ = p.queue.Finish(ctx, job.ID)
}

func SendEmail(ctx context.Context, payload []byte) error    { return nil }
func RebuildIndex(ctx context.Context, payload []byte) error { return nil }
