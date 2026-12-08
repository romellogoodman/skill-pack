// Package store reads and updates rows in the jobs table.
package store

import (
	"context"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

type Job struct {
	ID       int64
	Kind     string
	Payload  []byte
	Attempts int
}

type Store struct {
	pool *pgxpool.Pool
}

func Open(ctx context.Context, dsn string) (*Store, error) {
	pool, err := pgxpool.New(ctx, dsn)
	if err != nil {
		return nil, err
	}
	return &Store{pool: pool}, nil
}

func (s *Store) Close() { s.pool.Close() }

// Claim locks and returns the oldest runnable job, or nil when the queue is empty.
func (s *Store) Claim(ctx context.Context) (*Job, error) {
	row := s.pool.QueryRow(ctx, `
		UPDATE jobs SET state = 'running', attempts = attempts + 1
		WHERE id = (
			SELECT id FROM jobs
			WHERE state = 'queued' AND run_at <= now()
			ORDER BY run_at
			FOR UPDATE SKIP LOCKED
			LIMIT 1
		)
		RETURNING id, kind, payload, attempts`)
	var job Job
	if err := row.Scan(&job.ID, &job.Kind, &job.Payload, &job.Attempts); err != nil {
		if err.Error() == "no rows in result set" {
			return nil, nil
		}
		return nil, err
	}
	return &job, nil
}

func (s *Store) Finish(ctx context.Context, id int64) error {
	_, err := s.pool.Exec(ctx, `UPDATE jobs SET state = 'done' WHERE id = $1`, id)
	return err
}

func (s *Store) Retry(ctx context.Context, id int64, after time.Duration) error {
	_, err := s.pool.Exec(ctx,
		`UPDATE jobs SET state = 'queued', run_at = now() + $2 WHERE id = $1`, id, after)
	return err
}
