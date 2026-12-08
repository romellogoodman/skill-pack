// Package queue is a small Redis-backed job queue shared by the server
// (which enqueues) and the worker (which dequeues).
package queue

import (
	"context"
	"encoding/json"
	"time"

	"github.com/redis/go-redis/v9"
)

const key = "feedhub:jobs"

type Job struct {
	FeedID string `json:"feed_id"`
}

type Queue struct {
	rdb *redis.Client
}

func New(url string) *Queue {
	opts, err := redis.ParseURL(url)
	if err != nil {
		opts = &redis.Options{Addr: "localhost:6379"}
	}
	return &Queue{rdb: redis.NewClient(opts)}
}

func (q *Queue) Enqueue(ctx context.Context, job Job) error {
	payload, err := json.Marshal(job)
	if err != nil {
		return err
	}
	return q.rdb.LPush(ctx, key, payload).Err()
}

// Dequeue blocks until a job is available or ctx is cancelled.
func (q *Queue) Dequeue(ctx context.Context) (Job, error) {
	var job Job
	res, err := q.rdb.BRPop(ctx, 5*time.Second, key).Result()
	if err != nil {
		return job, err
	}
	return job, json.Unmarshal([]byte(res[1]), &job)
}
