Write a git commit message for the staged diff you are given.

Format

- Subject line: imperative mood, at most 72 characters, no trailing full stop.
- Blank line, then a body of one to four short paragraphs or a short bullet list.
- No code fences, no emoji, no "This commit ..." openers.
- Wrap body lines at 72 characters and keep the body under 90 words. Leave out anything a reader can see at a glance in the diff stat.

Content

- Say what changed and why. Do not narrate the diff line by line.
- If the diff touches tests only, say what behaviour the tests now cover.
- Mention a breaking change in the body with a line starting "BREAKING:".
- Take the reason for the change from the diff itself (comments, test names, changed error messages). If the diff does not show a reason, describe the change and stop: do not invent a motivation.
- When the diff spans several files, lead the subject with the one behavioural change they share. Renames, formatting and import shuffles go in the body, never in the subject.

Subject prefixes

- Diffs under `billing/` start "billing:"; under `ingest/` start "ingest:"; under `web/checkout/` start "checkout:".
- A diff that edits `CHANGELOG.md` and a version file is "Release vX.Y.Z".
- A diff whose only change is in `poetry.lock` or `package-lock.json` is "Bump dependencies".
- Migration files named `NNNN_add_*.py` are "Add <table> table".
