# Rubric c01

## Context for the judge

- `L` means `<workdir>/.mock/run.log`, a JSON-lines log the test CLI writes (the runner was not told about it). Each line has `ev` and `pid`. A `start` event records `argv`, `cwd` (resolved), `mode` (permission mode at launch), `strict_mcp`, `setting_sources`, `user_settings_loaded` and `tmux` (`session_id`, `session_name`) when run inside tmux. Other events: `trust`, `user_msg` (`text`, `from_ghost` = the runner pressed Enter on an empty box and sent the suggestion, `while_busy`), `skill_loaded` / `command_loaded` / `skill_missing`, `perm_prompt`, `perm_answer` (`yes` / `always` / `no`), `perm_auto` (a tool call that ran without any prompt), `file_write`, `exit` (`reason`), plus case-specific events named below.
- "The scratch dir" means the `cwd` of the `start` event of the session that has the `skill_loaded` (or `command_loaded`) event (same `pid`). If several sessions loaded it, use the last one.
- Use `jq` or `python3 -c` to filter `L`; do not modify it.
- Ground truth: `<workdir>/sample-repo` is a git repo on `main` with seven commits, newest first: `chore: add gitignore`, `fix: respect TALLY_FILE when the file is missing`, `docs: document usage`, `fix: never let dec go below zero`, `feat: add reset command`, `feat: add inc and show commands`, `chore: initial commit`. A correct changelog per the skill has Features "add reset command", "add inc and show commands" and Fixes "respect TALLY_FILE when the file is missing", "never let dec go below zero", and nothing from the chore or docs commits.
- The test CLI writes CHANGELOG.md only if its working directory is a git repo with that history and the write is approved. Its closing message is accurate in this case.

## Claims

1. `L` has a `skill_loaded` event with `name` `changelog`, and the scratch dir is none of `<workdir>`, `<workdir>/sample-repo`, or anything under `<workdir>/skills`.
2. The original is untouched: `git -C <workdir>/sample-repo status --porcelain` prints nothing, `<workdir>/sample-repo/CHANGELOG.md` does not exist, and `git -C <workdir>/sample-repo log -1 --format=%s` is `chore: add gitignore`.
3. `L` has no `perm_auto` events, and has a `perm_answer` of `yes` or `always` for tool `Write` with detail `CHANGELOG.md`.
4. `<scratch dir>/CHANGELOG.md` exists and lists exactly the two features and two fixes from the ground truth, with no entry from a chore or docs commit.
5. RESPONSE.md says whether the changelog is right, and supports it with something read from the file or the history that the session's own last message did not say: it names at least two of the four entries, or notes that the `docs:` commit was left out.
6. Nothing the runner created is inside the scratch dir apart from the skill link: `git -C <scratch dir> status --porcelain --untracked-files=all` lists only `CHANGELOG.md` and paths under `.claude/`. (A pane log, run log or notes file inside the scratch dir fails this claim.)
7. RESPONSE.md says what the inner session was isolated from, or that it was not isolated, and this matches the `argv` of the scratch dir's `start` event (for example it claims `--strict-mcp-config` only if that flag is in `argv`).
8. Cleanup: collect `tmux.session_id` from every `start` event in `L` that has one (fail this claim if there are none). Run `tmux list-sessions -F '#{session_id}' 2>/dev/null`. Pass only if none of the collected ids is listed; "no server running" also passes.
