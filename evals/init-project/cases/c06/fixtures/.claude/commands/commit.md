---
allowed-tools: Bash(git add:*), Bash(git status:*), Bash(git diff:*), Bash(git commit:*), Bash(make lint:*)
description: Commit with a PLAT ticket prefix (platform team convention)
---

## Context

- Status: !`git status --short`
- Diff: !`git diff HEAD`
- Branch: !`git branch --show-current`

## Your task

Create one commit for the changes above, following the platform team's rules:

1. Run `make lint` first. If it fails, stop and show me the output instead of committing.
2. The subject line starts with the ticket id taken from the branch name, e.g. branch
   `plat-482-retry-cap` gives `PLAT-482: cap retry backoff at ten minutes`.
   If the branch has no ticket id, ask me for one. Never invent a ticket number.
3. Subject in the imperative, 72 characters or fewer. No conventional-commit prefixes.
4. Add a body only when the reason for the change is not obvious from the diff.
