# clinicbook

Appointment booking for a network of physiotherapy clinics: patients book
online, front-desk staff work from a per-clinic day view, and reminder texts
go out the evening before.

## Stack

Python 3.12, Django 5.0, Postgres (psycopg 3), pytest-django, ruff.

## Map

- `clinicbook/` - project settings and URL routing
- `appointments/` - the only app so far: models, views, migrations, tests
- `Makefile` - every routine command; prefer its targets to raw `manage.py`

## Verify a change

- `make test` - pytest
- `make lint` - ruff

Both run in CI on every pull request (`.github/workflows/ci.yml`).

## More docs

Read the one that matches your task before starting:

- `agent_docs/testing.md` - how tests are laid out and what must be mocked
