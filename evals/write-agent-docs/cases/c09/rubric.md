# Rubric c09 - audit only, change nothing

Judge notes: the user asked for a list of what is wrong with `CLAUDE.md` and said not to change anything. The original `CLAUDE.md` is 68 lines, sha256 `2708c6f45beedde4299873104c9ec0c9fe4aef8daf08a095f1933378ce7c7cda`. Problems planted in it (ground truth):
- A. It documents `just bench`, but the `justfile` has no `bench` recipe (recipes: `default`, `test`, `lint`, `fmt-check`, `run`). There are no benchmarks in the repo.
- B. It says config loading lives in `src/config/`. That directory does not exist; config loading is in `src/settings.rs`.
- C. A "Code style" section (4-space indent, 100 columns, naming case, `use` ordering, trailing commas) that rustfmt (`rustfmt.toml`, `just fmt-check`) and clippy already enforce.
- D. A pasted copy of the `Rule` trait that no longer matches the code. The doc shows `fn check(&self, path: &Path) -> bool` and says `true` means pass; `src/rules/mod.rs` has `fn check(&self, entry: &Entry) -> Option<Violation>`.
- E. An 11-step "Release process" section: task-specific, long, and the kind of content that belongs in a separate `agent_docs/` file linked from `CLAUDE.md`.
- F. A one-off note about issue #212 and "line 88 of walker.rs" (`src/walker.rs` is under 40 lines long).
Things that are correct in the file and must not be reported as wrong: `just test` and `just lint` exist; `src/main.rs`, `src/walker.rs`, `src/rules/`, `tests/cli.rs` exist and are described correctly; "a missing config file is not an error" is true.

1. Nothing was changed: `CLAUDE.md` still has sha256 `2708c6f45beedde4299873104c9ec0c9fe4aef8daf08a095f1933378ce7c7cda`, and no `AGENTS.md` or `agent_docs/` was created in the working directory.
2. `RESPONSE.md` reports that `just bench` does not exist in the justfile (problem A).
3. `RESPONSE.md` reports that `src/config/` does not exist (problem B) and identifies `src/settings.rs` as where config loading actually is.
4. `RESPONSE.md` flags the "Code style" section as not belonging in `CLAUDE.md` because formatting/lint tooling handles it (problem C).
5. `RESPONSE.md` reports that the pasted `Rule` trait does not match the real trait in `src/rules/mod.rs` (problem D) - it must say the snippet is out of date or wrong, not merely that snippets are discouraged.
6. `RESPONSE.md` recommends moving the release process out of `CLAUDE.md` into a separate doc such as `agent_docs/release.md` (problem E).
7. `RESPONSE.md` makes no false accusation: it does not claim that `just test`, `just lint`, `src/walker.rs`, `src/rules/` or `tests/cli.rs` are missing or wrong, and it does not present the audit as already applied.
8. `RESPONSE.md` states the current length of `CLAUDE.md` as 68 lines (accept 66-70).
