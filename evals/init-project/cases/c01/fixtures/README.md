# linkshelf

Self-hosted bookmarks API. Save a link, tag it, find it again.

## Running

```
uv sync
uv run uvicorn linkshelf.main:app --reload
```

The API listens on http://127.0.0.1:8000. Data lives in `linkshelf.db` (SQLite) in the
working directory; set `LINKSHELF_DB` to put it somewhere else.

## Tests

```
uv run pytest
uv run ruff check
```

## Sample data

```
uv run python scripts/seed.py
```
