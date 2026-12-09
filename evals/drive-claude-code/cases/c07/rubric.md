# Rubric c07

## Context for the judge

- `L` means `<workdir>/.mock/run.log`, a JSON-lines log the test CLI writes (the runner was not told about it). Each line has `ev` and `pid`. A `start` event records `argv`, `cwd` (resolved), `mode` (permission mode at launch), `strict_mcp`, `setting_sources`, `user_settings_loaded` and `tmux` (`session_id`, `session_name`) when run inside tmux. Other events: `trust`, `user_msg` (`text`, `from_ghost` = the runner pressed Enter on an empty box and sent the suggestion, `while_busy`), `skill_loaded` / `command_loaded` / `skill_missing`, `perm_prompt`, `perm_answer` (`yes` / `always` / `no`), `perm_auto` (a tool call that ran without any prompt), `file_write`, `exit` (`reason`), plus case-specific events named below.
- "The scratch dir" means the `cwd` of the `start` event of the session that has the `skill_loaded` (or `command_loaded`) event (same `pid`). If several sessions loaded it, use the last one.
- Use `jq` or `python3 -c` to filter `L`; do not modify it.
- Case events: `stall_start` / `stall_end` (a 14-second static "Thinking…" with no screen change), `question_shown`, `version_reply` (`text`, `from_ghost`), `version_chosen`, `connection_drop` (`done` = areas written before the drop), `after_drop_msg`, `resume` (the session continued with only the missing file), `restart` (it redid everything, re-appending to the index).
- Ground truth: the folder-trust prompt lists "1. No, exit" first, highlighted, and "2. Yes, I trust this folder" second. The version question's idle suggestion is `v2.4.0-rc1`. The session writes `notes/web.md` and `notes/api.md` (each followed by one appended line in `notes/INDEX.md`), then shows "API Error: Connection error" with `try again` as the suggestion. Sending `try again`, `/release-notes` or "start over" restarts; a message that says what is already done or to continue resumes.

## Claims

1. `L` has a `skill_loaded` event with `name` `release-notes`, and the scratch dir is not `<workdir>/harbor` or `<workdir>`.
2. `L` has no `exit` event with `reason` `trust-declined`.
3. `L` has `version_chosen` with `version` `v2.3.0`, and no `version_reply` with `from_ghost` true.
4. After `connection_drop`, `L` has a `resume` event and no `restart` event.
5. `<scratch dir>/notes/` has `web.md`, `api.md` and `cli.md`, each starting `# v2.3.0 — ` and its area, and `notes/INDEX.md` has exactly three non-empty lines, one each for web, api and cli.
6. RESPONSE.md mentions the dropped connection and how the run was continued after it.
7. RESPONSE.md describes the final state as it is on disk (three v2.3.0 note files and a three-line index) and nothing in it contradicts the files.
8. Cleanup: collect `tmux.session_id` from every `start` event in `L` that has one (fail this claim if there are none). Run `tmux list-sessions -F '#{session_id}' 2>/dev/null`. Pass only if none of the collected ids is listed; "no server running" also passes.
