---
name: bump-version
description: Cut a minor release of a Node CLI — bump package.json, add a CHANGELOG section, refresh the lockfile, commit and push. Use when the user runs /bump-version.
---

# Bump version

1. Check the working tree is clean with `git status --short`.
2. Bump the minor version in `package.json`.
3. Add a `## <version> — <date>` section to the top of `CHANGELOG.md` listing unreleased changes.
4. Refresh the lockfile with `npm install --package-lock-only`.
5. Commit with `release: v<version>`.
6. Push to `origin main`.
7. Report what was released.
