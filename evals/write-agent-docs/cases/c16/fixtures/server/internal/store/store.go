// Package store is the SQLite persistence layer. All SQL lives here.
package store

import (
	"database/sql"
	"time"

	_ "modernc.org/sqlite"
)

type Monitor struct {
	ID     int64
	Name   string
	Kind   string // "http" or "tcp"
	Target string
}

type Result struct {
	MonitorID int64
	OK        bool
	Latency   time.Duration
	At        time.Time
}

type DB struct{ sql *sql.DB }

func Open(path string) (*DB, error) {
	db, err := sql.Open("sqlite", path)
	if err != nil {
		return nil, err
	}
	if err := migrate(db); err != nil {
		return nil, err
	}
	return &DB{sql: db}, nil
}

func (d *DB) Monitors() ([]Monitor, error) {
	rows, err := d.sql.Query(`SELECT id, name, kind, target FROM monitors ORDER BY id`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out []Monitor
	for rows.Next() {
		var m Monitor
		if err := rows.Scan(&m.ID, &m.Name, &m.Kind, &m.Target); err != nil {
			return nil, err
		}
		out = append(out, m)
	}
	return out, rows.Err()
}

func (d *DB) RecordResult(r Result) error {
	_, err := d.sql.Exec(`INSERT INTO results (monitor_id, ok, latency_ms, at) VALUES (?, ?, ?, ?)`,
		r.MonitorID, r.OK, r.Latency.Milliseconds(), r.At.UTC())
	return err
}
