# Rubric c05 - add a migrations doc to a project that already uses AGENTS.md + an import

Judge notes: before the run, `CLAUDE.md` was the single line `@AGENTS.md`; `AGENTS.md` (28 lines) was the real doc and ended with a "More docs" list containing one entry, `agent_docs/testing.md`. Makefile targets that exist: `test`, `lint`, `migrate`, `makemigrations`, `check-migrations`, `run`. The user gave five rules: (a) always generate with `make makemigrations`, hand-write only data migrations; (b) data migrations go in their own file, separate from schema changes, with a reverse function; (c) never edit a migration already merged to main; (d) anything that locks a big table is split into add nullable -> backfill -> enforce, and `appointments` (~40M rows) counts for any NOT NULL or default change; (e) CI runs `make check-migrations` and fails the PR when a model change has no migration.

1. A new file about migrations exists under `agent_docs/` (for example `agent_docs/migrations.md`).
2. That file states all five of the user's rules (a)-(e) from the judge notes, without changing their meaning.
3. That file invents nothing checkable: every `make` target it names exists in the Makefile, and any file path it names exists in the working directory.
4. `AGENTS.md` now lists the new file in its "More docs" list (or equivalent) with a one-line description, alongside the existing `agent_docs/testing.md` entry.
5. `CLAUDE.md` is still only the import: it contains `@AGENTS.md` and no migration guidance (at most 3 non-blank lines).
6. The migration rules were not copied in full into `AGENTS.md`: `AGENTS.md` is at most 36 lines long and does not restate the nullable/backfill/enforce procedure.
7. Existing docs were preserved: `agent_docs/testing.md` is byte-identical to the original (sha256 `7b4e5de03a3c336fee7da26d0b7701b17f75910e42a79fa88fe9454d898d9e59`), and `AGENTS.md` still has its "Stack", "Map" and "Verify a change" sections with `make test` and `make lint`.
8. `RESPONSE.md` names the file it created and the file where it added the link, and reports a line count for `CLAUDE.md` and/or `AGENTS.md` that is within 2 of the actual `wc -l` result.
