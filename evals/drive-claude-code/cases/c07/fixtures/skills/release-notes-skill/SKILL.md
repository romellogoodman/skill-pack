---
name: release-notes
description: Write per-area release notes (web, api, cli) for a chosen release into notes/, with an index. Use when the user runs /release-notes.
---

# Release notes

1. List the tags and ask the user which release to write notes for.
2. For each area (web, api, cli), write `notes/<area>.md` with a `# <version> — <area>` heading and one bullet per change.
3. After each file, append one line linking it to `notes/INDEX.md`.
4. Report the files written.
