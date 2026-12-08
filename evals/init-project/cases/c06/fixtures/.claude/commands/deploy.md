---
allowed-tools: Bash(make image:*), Bash(git rev-parse:*)
description: Build the dev image for the current commit
---

Build the image with `make image` and report the short commit hash it was built from
(!`git rev-parse --short HEAD`). Do not push the image; pushing happens in CI.
