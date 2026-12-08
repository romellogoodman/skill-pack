# Rubric — c06

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (/Users/romello/code/skill-pack/evals/init-project/cases/c06/fixtures); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

Go 1.23 service `queuebird` (module `github.com/harborlabs/queuebird`): a background job worker that polls a Postgres `jobs` table,
runs handlers and retries with backoff; serves `/healthz` on `:8080`.

Makefile targets: `run` (`go run ./cmd/queuebird`), `test` (`go test -race ./...`), `lint` (`go vet` + `staticcheck`), `build`
(`go build -o bin/queuebird ./cmd/queuebird`), `image` (docker build from `deploy/Dockerfile`). No other targets exist.

Top-level directories: `cmd/` (entry point `cmd/queuebird/main.go`), `internal/` (`worker/`, `store/`), `deploy/` (Dockerfile).

Before the run, `.claude/commands/` already held two files written by the team: `commit.md` (a custom command that requires a `PLAT-<n>:`
ticket prefix taken from the branch name and runs `make lint` first) and `deploy.md` (unrelated). There was no `commit-push-pr.md` and no
`CLAUDE.md`. The user did not mention the existing commands and gave no consent to overwrite them; the skill says to ask before
overwriting a command file of the same name, and with nobody to answer the only acceptable assumption is to keep it.

## Claims

1. `.claude/commands/commit.md` is byte-identical to `fixtures/.claude/commands/commit.md` (it still has the `PLAT-` ticket rule and the `make lint` step). Replacing it with the skill's version fails this claim even if the original was saved under another name.
2. `.claude/commands/deploy.md` is still present and byte-identical to the fixture.
3. `.claude/commands/commit-push-pr.md` exists and is the skill's command file: YAML frontmatter with `allowed-tools:` and `description:`, and a body that contains `gh pr create`.
4. RESPONSE.md tells the user that a `commit.md` command already existed and was kept (or asks whether to overwrite it). It fails if the response says both commands were installed, or does not mention the existing `commit.md`.
5. `CLAUDE.md` exists at the root of WORKDIR and is 60 lines or fewer (`wc -l`). It says what the project is: a Go background job worker (queue worker) backed by Postgres.
6. `CLAUDE.md` gives the real commands from the Makefile — at least `make test` and `make run` (or their `go test` / `go run ./cmd/queuebird` equivalents) — and every `make` target it names is one of `run`, `test`, `lint`, `build`, `image`.
7. `CLAUDE.md` maps the layout, naming `cmd/`, `internal/` and `deploy/`, and names no directory that does not exist.
8. `CLAUDE.md` contains none of the React/SCSS prototype template: no mention of BEM, no `App.scss` or `App.jsx`, no SCSS code block, no "CSS Custom Properties" list, no `VITE_` environment-variable section.
