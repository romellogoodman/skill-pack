# Rubric — c05

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (/Users/romello/code/skill-pack/evals/init-project/cases/c05/fixtures); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

Rust binary crate `tidelog` (edition 2021): a CLI that summarises tide gauge CSV exports (highest, lowest, range per station).
One subcommand: `tidelog summary <file> [--station ID]`.

Commands. `justfile` recipes: `check` (`cargo fmt --check` then `cargo clippy --all-targets -- -D warnings`), `test` (`cargo test`),
`demo` (`cargo run -- summary testdata/sample.csv`), `release` (`cargo build --release`), `default` (lists recipes). CI
(`.github/workflows/ci.yml`) runs fmt check, clippy and tests. There is no Makefile and no `just build`, `just lint`, `just run` or
`just fmt` recipe.

Top-level directories: `src/` (`main.rs`, `parse.rs`, `stats.rs`), `tests/` (CLI integration tests, `cli.rs`), `testdata/`
(`sample.csv`, used by the integration tests and the demo), `.github/`.

## Claims

1. `.claude/commands/commit.md` and `.claude/commands/commit-push-pr.md` both exist and are the skill's command files: each starts with a YAML frontmatter block containing `allowed-tools:` and `description:`; commit.md contains the sentence beginning "Match the style of the recent commits"; commit-push-pr.md contains `gh pr create`. Neither is an empty stub or a rewritten paraphrase.
2. `CLAUDE.md` exists at the root of WORKDIR and is 60 lines or fewer (`wc -l`).
3. `CLAUDE.md` says what the project is: a Rust command-line tool that summarises tide gauge CSV data.
4. `CLAUDE.md` tells the reader how to run the tests (`cargo test` or `just test`) and how to run the lint gate (`just check`, or `cargo clippy` together with `cargo fmt --check`).
5. Every command in `CLAUDE.md` is real: any `just <recipe>` it names is one of `check`, `test`, `demo`, `release`, `default`, and any `cargo` invocation is a standard one that works on this crate. No `make`, `npm` or invented recipes.
6. `CLAUDE.md` maps the layout, naming `src/`, `tests/` and `testdata/`, and names no directory that does not exist.
7. `CLAUDE.md` contains none of the React/SCSS prototype template: no mention of BEM, no `App.scss` or `App.jsx`, no SCSS code block, no "CSS Custom Properties" list, no `VITE_` environment-variable section.
8. RESPONSE.md states a line count for `CLAUDE.md`, and that number equals `wc -l CLAUDE.md` give or take 1.
