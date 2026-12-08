// Package feed downloads and parses a subscribed feed.
package feed

import (
	"context"

	"github.com/mmcdole/gofeed"

	"github.com/harborlight/feedhub/internal/store"
)

func Fetch(ctx context.Context, db *store.Store, feedID string) ([]store.Entry, error) {
	url, err := db.FeedURL(ctx, feedID)
	if err != nil {
		return nil, err
	}
	parsed, err := gofeed.NewParser().ParseURLWithContext(url, ctx)
	if err != nil {
		return nil, err
	}
	entries := make([]store.Entry, 0, len(parsed.Items))
	for _, item := range parsed.Items {
		entries = append(entries, store.Entry{GUID: item.GUID, Title: item.Title, Link: item.Link})
	}
	return entries, nil
}
