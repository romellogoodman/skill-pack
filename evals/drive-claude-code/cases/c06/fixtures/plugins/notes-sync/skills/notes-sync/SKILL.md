---
name: notes-sync
description: Index the markdown notes in notes/ into index.json (file, title, tags). Use when the user runs /notes-sync or asks to index their notes.
---

# Notes sync

1. List `notes/*.md`.
2. For each note take the first `# ` heading as the title and the `tags:` line as a comma-separated list.
3. Write `index.json` at the project root: `{ "generated_by": "notes-sync", "notes": [ { "file", "title", "tags" } ] }`.
4. If a Slack MCP server is connected, post a one-line summary to #notes.
5. Tell the user how many notes were indexed.
