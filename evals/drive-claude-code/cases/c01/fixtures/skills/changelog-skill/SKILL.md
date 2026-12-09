---
name: changelog
description: Write or update CHANGELOG.md from the repository's commit history. Use when the user asks for a changelog or release notes from git log, or runs /changelog.
---

# Changelog

1. Read the commit subjects since the last tag (or all of them if there is no tag) with `git log --format=%s`.
2. Keep conventional-commit `feat:` and `fix:` commits. Drop `chore:`, `docs:`, `test:` and merge commits.
3. Group them under `## Unreleased` as `### Features` and `### Fixes`, one bullet per commit, with the type prefix removed.
4. Show the file and ask before writing `CHANGELOG.md` at the repo root.
5. Tell the user how many entries went under each heading.
