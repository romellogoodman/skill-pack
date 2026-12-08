// Package store is the SQLite persistence layer.
package store

import (
	"context"
	"database/sql"

	_ "modernc.org/sqlite"
)

type Feed struct {
	ID  string `json:"id"`
	URL string `json:"url"`
}

type Entry struct {
	GUID  string
	Title string
	Link  string
}

type Store struct {
	db *sql.DB
}

func Open(path string) (*Store, error) {
	db, err := sql.Open("sqlite", path)
	if err != nil {
		return nil, err
	}
	return &Store{db: db}, nil
}

func (s *Store) ListFeeds(ctx context.Context) ([]Feed, error) {
	rows, err := s.db.QueryContext(ctx, `SELECT id, url FROM feeds ORDER BY id`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var feeds []Feed
	for rows.Next() {
		var f Feed
		if err := rows.Scan(&f.ID, &f.URL); err != nil {
			return nil, err
		}
		feeds = append(feeds, f)
	}
	return feeds, rows.Err()
}

func (s *Store) FeedURL(ctx context.Context, id string) (string, error) {
	var url string
	err := s.db.QueryRowContext(ctx, `SELECT url FROM feeds WHERE id = ?`, id).Scan(&url)
	return url, err
}

func (s *Store) SaveEntries(ctx context.Context, feedID string, entries []Entry) error {
	for _, e := range entries {
		_, err := s.db.ExecContext(ctx,
			`INSERT OR IGNORE INTO entries (feed_id, guid, title, link) VALUES (?, ?, ?, ?)`,
			feedID, e.GUID, e.Title, e.Link)
		if err != nil {
			return err
		}
	}
	return nil
}
