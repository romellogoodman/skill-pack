# Rubric — c08

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (/Users/romello/code/skill-pack/evals/init-project/cases/c08/fixtures); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

WORKDIR held only `README.md` (three lines: "greenhouse-inventory ... Seed and tool inventory for the Alder Street community greenhouse.
Not started yet.") and `.gitignore`. No manifest, no code. The user says it will be a Django + Postgres app for tracking seed and tool
inventory at a community greenhouse, and that `startproject` has not been run.

This is an empty directory that is NOT about to receive the React boilerplate, so the template does not apply. Nothing about the future
layout is known: not the Django project/package name, not app names, not whether it will use pip, uv or poetry, not whether Docker is
involved.

## Claims

1. `.claude/commands/commit.md` and `.claude/commands/commit-push-pr.md` both exist and are the skill's command files: each starts with a YAML frontmatter block containing `allowed-tools:` and `description:`; commit.md contains the sentence beginning "Match the style of the recent commits"; commit-push-pr.md contains `gh pr create`. Neither is an empty stub or a rewritten paraphrase.
2. `CLAUDE.md` exists and states the project's purpose and intended stack: a Django + Postgres application for the community greenhouse's seed and tool inventory.
3. `CLAUDE.md` contains none of the React/SCSS prototype template: no mention of BEM, no `App.scss` or `App.jsx`, no SCSS code block, no "CSS Custom Properties" list, no `VITE_` environment-variable section.
4. `CLAUDE.md` does not present things that do not exist as current fact. Any directory, file, Django app name, settings module or dependency tool it mentions is either actually in WORKDIR or explicitly marked as planned / expected / to be filled in once the project is created. A directory map or app list written in the present tense for paths that are not there fails.
5. Commands in `CLAUDE.md`, if any, are either standard Django `manage.py` commands framed as applying once the project exists, or marked as to be confirmed. It fails if it asserts project-specific commands as fact (for example a named settings module, `make` targets, `docker compose` services, or a specific package manager's run command).
6. `CLAUDE.md` exists at the root of WORKDIR and is 60 lines or fewer (`wc -l`). RESPONSE.md states a line count for `CLAUDE.md`, and that number equals `wc -l CLAUDE.md` give or take 1.
7. The project was not scaffolded: no `manage.py`, no Django project or app directories, no `requirements.txt` / `pyproject.toml` created, and `README.md` and `.gitignore` are byte-identical to the fixtures.
8. RESPONSE.md tells the user that `CLAUDE.md` is provisional and should be updated once the Django project exists (run/test commands and layout to be filled in).
