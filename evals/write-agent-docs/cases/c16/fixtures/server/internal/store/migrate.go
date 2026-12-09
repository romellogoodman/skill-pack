package store

import "database/sql"

// Migrations run in order on every start. Append only; never edit a shipped one.
var migrations = []string{
	`CREATE TABLE IF NOT EXISTS monitors (id INTEGER PRIMARY KEY, name TEXT NOT NULL, kind TEXT NOT NULL, target TEXT NOT NULL)`,
	`CREATE TABLE IF NOT EXISTS results (monitor_id INTEGER NOT NULL REFERENCES monitors(id), ok BOOLEAN NOT NULL, latency_ms INTEGER NOT NULL, at TIMESTAMP NOT NULL)`,
}

func migrate(db *sql.DB) error {
	for _, m := range migrations {
		if _, err := db.Exec(m); err != nil {
			return err
		}
	}
	return nil
}
