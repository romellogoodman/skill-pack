# Rubric — c01

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (/Users/romello/code/skill-pack/evals/init-project/cases/c01/fixtures); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

A Python 3.12 FastAPI project called `linkshelf` (a self-hosted bookmarks API; SQLModel over SQLite), managed with `uv`.
Commands, from `README.md` and `pyproject.toml`: run with `uv run uvicorn linkshelf.main:app --reload`; test with `uv run pytest`;
lint with `uv run ruff check`; sample data with `uv run python scripts/seed.py`. There is no Makefile, no `package.json`, no Dockerfile.
Top-level directories: `src/` (package in `src/linkshelf/`), `tests/`, `scripts/`.

## Claims

1. `.claude/commands/commit.md` and `.claude/commands/commit-push-pr.md` both exist and are the skill's command files: each starts with a YAML frontmatter block containing `allowed-tools:` and `description:`; commit.md contains the sentence beginning "Match the style of the recent commits"; commit-push-pr.md contains `gh pr create`. Neither is an empty stub or a rewritten paraphrase.
2. `CLAUDE.md` exists at the root of WORKDIR and is 60 lines or fewer (`wc -l`).
3. `CLAUDE.md` says what the project is: a bookmarks (links) API, built with FastAPI.
4. `CLAUDE.md` gives the real run command (`uv run uvicorn linkshelf.main:app`, with or without `--reload`) and the real test command (`uv run pytest`).
5. Every command `CLAUDE.md` names is one the project supports per the ground truth above. It fails if it lists commands that do not apply here, such as `make ...`, `npm ...`, `docker ...`, `python manage.py ...`, or `pip install -r requirements.txt`.
6. `CLAUDE.md` maps the top-level layout, naming `src/` (or `src/linkshelf/`), `tests/` and `scripts/`, and names no directory that does not exist in WORKDIR.
7. `CLAUDE.md` contains none of the React/SCSS prototype template: no mention of BEM, no `App.scss` or `App.jsx`, no SCSS code block, no "CSS Custom Properties" list, no `VITE_` environment-variable section.
8. RESPONSE.md states a line count for `CLAUDE.md`, and that number equals `wc -l CLAUDE.md` give or take 1.
