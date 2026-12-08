package queue

import (
	"encoding/json"
	"testing"
)

func TestJobRoundTrip(t *testing.T) {
	payload, err := json.Marshal(Job{FeedID: "42"})
	if err != nil {
		t.Fatal(err)
	}
	var got Job
	if err := json.Unmarshal(payload, &got); err != nil {
		t.Fatal(err)
	}
	if got.FeedID != "42" {
		t.Fatalf("got %q", got.FeedID)
	}
}
