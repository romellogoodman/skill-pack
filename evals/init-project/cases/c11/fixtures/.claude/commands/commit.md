---
allowed-tools: Bash(git add:*), Bash(git status:*), Bash(git diff:*), Bash(git commit:*)
description: Commit the clinic way
---

## Context

- Status: !`git status --short`
- Diff: !`git diff HEAD`
- Last five subjects: !`git log --format=%s -5`

## Your task

Make one commit.

- Subject: plain sentence, imperative, no prefix, no trailing full stop, 60 characters at most.
- If the change touches `migrations/`, the body's first line is `Migration: yes` so
  whoever deploys knows to run `make migrate`.
- If the diff contains anything that looks like a real staff member's name or phone
  number in test data, stop and tell me instead of committing.
- Sign off with `-s`.
