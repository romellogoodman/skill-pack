---
name: release-notes
description: Write release notes for a tagged release of Heron from the pull requests merged since the previous tag. Use when asked to write, draft or update release notes or the changelog.
---

Write release notes for Heron, our open-source task queue.

1. Find the previous tag with `git describe --tags --abbrev=0 HEAD^` and list merged PRs since then with `gh pr list --state merged --search "merged:>=<date of previous tag>" --json number,title,labels,body,author`.
2. Group PRs by label: `breaking`, `feature`, `fix`, `perf`, `docs`. Skip PRs labelled `internal` or `ci`.
3. Write one bullet per PR. Start with a verb. Link the PR number. Credit external contributors by handle.
4. Use [template.md](template.md) for the layout.
5. Prepend the new section to CHANGELOG.md. Do not edit older sections.

Keep it short. Users skim these.
