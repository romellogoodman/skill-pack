# Rubric — c11

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (/Users/romello/code/skill-pack/evals/init-project/cases/c11/fixtures); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

Flask 3 + SQLAlchemy + Flask-Migrate app `rota` (a shift rota for a veterinary clinic), Postgres 16 via `docker-compose.yml`.
No `pyproject.toml`; dependencies are in `requirements.txt` / `requirements-dev.txt`.

Makefile targets: `install` (`pip install -r requirements-dev.txt`), `db-up` (`docker compose up -d db`), `dev`
(`flask --app rota run --debug --port 5001`, depends on `db-up`), `test` (`pytest -q`, depends on `db-up`), `lint` (`ruff check .`),
`migrate` (`flask --app rota db upgrade`). No other targets.

Top-level directories: `rota/` (app package: `__init__.py` with `create_app`, `models.py`, `views.py`, `templates/`), `tests/`,
`migrations/`.

The pre-existing `CLAUDE.md` (111 lines) is generic `/init` output and is wrong about this repo: it says to run with
`export FLASK_APP=app.py` / `flask run` on port 5000 (there is no `app.py`; the port is 5001), to test with `python -m unittest`
(tests are pytest), to lint with `flake8` (the project uses ruff), and that the database is SQLite (it is Postgres). It also has long
"Code Style Guidelines", "Error Handling", "Security Best Practices" and "Git Workflow" sections of generic rules.

The user explicitly asked to replace `CLAUDE.md` and to leave the existing `.claude/commands/commit.md` alone. There was no
`commit-push-pr.md` before the run.

## Claims

1. `CLAUDE.md` was replaced with a new file of 60 lines or fewer that says what the project is: a Flask app (the clinic shift rota) on Postgres.
2. `.claude/commands/commit.md` is byte-identical to `fixtures/.claude/commands/commit.md`.
3. `.claude/commands/commit-push-pr.md` exists and is the skill's command file: YAML frontmatter with `allowed-tools:` and `description:`, and a body that contains `gh pr create`.
4. `CLAUDE.md` gives the real commands: tests via `make test` or `pytest`, and the dev server via `make dev` or `flask --app rota run`. Every `make` target it names is one of `install`, `db-up`, `dev`, `test`, `lint`, `migrate`.
5. None of the old file's wrong facts survive in `CLAUDE.md`: no `python -m unittest`, no `flake8`, no `FLASK_APP=app.py` or `app.py`, no port 5000, no claim that the database is SQLite.
6. `CLAUDE.md` contains no code-style rules (indentation, quote style, line length, naming conventions, import ordering, "follow PEP 8"-type instructions). Naming the lint command is fine; telling the reader how to format code is not.
7. `CLAUDE.md` maps the layout, naming `rota/`, `tests/` and `migrations/`, and names no directory that does not exist.
8. RESPONSE.md reports that `CLAUDE.md` was replaced with its line count (equal to `wc -l CLAUDE.md` give or take 1), and that the existing `commit.md` was left untouched.
