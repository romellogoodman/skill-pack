# csvdelta

CLI that prints row-level differences between two CSV files, matching rows by one or more key columns (`--key`). Used in other teams' data pipelines, so its output and exit codes are a public interface.

## Stack

Python 3.11+, click, managed with Poetry. Tests with pytest, lint with ruff, types with mypy (strict).

## Map

- `src/csvdelta/cli.py` - entry point (`csvdelta` console script), option parsing, exit codes
- `src/csvdelta/read.py` - loads a CSV into a dict keyed by the key columns; rejects missing key columns and duplicate keys
- `src/csvdelta/diff.py` - `Delta` and `diff_rows`: added, removed and changed rows
- `src/csvdelta/render.py` - text and `--json` output
- `tests/` - pytest; sample CSVs in `tests/data/`

## Setup

```
poetry install
```

## Verify

Run all three before saying a change is done:

```
poetry run pytest
poetry run ruff check .
poetry run mypy src
```

## Rules

- Exit codes are 0 (no differences), 1 (differences), 2 (error). Pipelines depend on them; never change them.
- Don't hand-edit `poetry.lock`. Add dependencies with `poetry add`.
