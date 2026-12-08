# CLAUDE.md

## Overview

parcel-tracker is the internal API behind the "Where is my order?" page. It
polls carriers (UPS, DHL), maps each carrier's status codes onto one small set
of normalised statuses, and serves them to the storefront and the support tool.

Stack: Python 3.12, FastAPI, SQLAlchemy 2 (async), Alembic, Postgres 16.

## Layout

- `app/main.py` - FastAPI app, mounts routers
- `app/routes/` - HTTP endpoints
- `app/carriers/` - one module per carrier
- `app/models.py` - SQLAlchemy models
- `migrations/` - Alembic migrations
- `tests/` - pytest

## Code style

- Use 4 spaces for indentation, never tabs.
- Use double quotes for strings.
- Maximum line length is 100 characters.
- Always add trailing commas in multi-line collections and call sites.
- Sort imports: standard library, then third party, then `app.`.
- Use f-strings, not `.format()` or `%`.
- Prefer `X | None` to `Optional[X]`.

## Commands

- `make help` - list targets
- `make dev` - run the API on port 8000 with reload
- `make test` - run the tests
- `make lint` - ruff check and format check
- `make typecheck` - mypy
- `make migrate` - apply migrations
- `make migration m="message"` - generate a migration
- `make downgrade` - roll back one migration
- `docker compose up -d db` - start Postgres
- `docker compose down` - stop Postgres
- `docker compose logs -f db` - tail Postgres logs
- `docker compose exec db psql -U parcel parcel_test` - open psql
- `pip install -e ".[dev]"` - install
- `git status` - see what changed
- `git diff` - review your changes before finishing
- `git log --oneline -20` - recent history

IMPORTANT: the tests talk to a real Postgres. Run `docker compose up -d db`
before `make test` or every test that touches the database fails with a
connection error on port 5433.

## Database migrations

We use Alembic. Follow these steps whenever you change `app/models.py`:

1. Change the model.
2. Run `make migration m="add delivered_at to shipments"`. Use an imperative,
   lower-case message; it becomes the file name.
3. Open the generated file in `migrations/versions/` and read it. Autogenerate
   misses server defaults and renames (it emits a drop and an add, which loses
   data). Fix those by hand.
4. Run `make migrate`, then `make downgrade`, then `make migrate` again to
   prove the downgrade works.
5. Commit the model change and the migration together.

Rules:

- Never edit a migration that has already been merged to `main`. Add a new
  one instead. Production has already run the old one.
- Never put data backfills in the same revision as a schema change. Write a
  second revision that only moves data, so it can be re-run or skipped.
- Adding a NOT NULL column to `shipments` needs three revisions: add it
  nullable, backfill, then set NOT NULL. The table is large enough that a
  single step locks it for minutes.
- Every `upgrade()` needs a working `downgrade()`.

## Adding a new carrier

To add a carrier, create `app/carriers/<name>.py` and subclass `Carrier`:

```python
class Carrier:
    name: str

    def track(self, number):
        """Return the raw status dict from the carrier."""
        raise NotImplementedError
```

Then:

1. Map every carrier code onto one of the normalised statuses. Anything you
   cannot map becomes `exception`; never invent a new status.
2. Register the class in `REGISTRY` in `app/carriers/__init__.py`.
3. Add a test with a recorded response. Do not call the carrier's real API
   from tests.
4. Carrier credentials come from environment variables named
   `<CARRIER>_API_KEY`. Never hard-code them.

## Notes and reminders

- IMPORTANT!!! On 2026-03-02 Claude deleted `tests/fixtures/` while "cleaning
  up". DO NOT delete directories you did not create.
- Stop leaving `print()` calls in `tests/test_shipments.py`.
- The DHL sandbox was down the week of April 14, ignore DHL timeouts.
- When you fixed the 404 handler last time you forgot the support tool also
  calls `/shipments/{id}/refresh`. Remember that.
- Be careful.
- ALWAYS think step by step.
