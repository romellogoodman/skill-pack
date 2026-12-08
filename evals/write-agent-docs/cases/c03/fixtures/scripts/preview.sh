#!/usr/bin/env bash
set -euo pipefail
branch="${1:?usage: preview.sh <branch>}"
slug="$(echo "$branch" | tr '/_' '--' | tr '[:upper:]' '[:lower:]')"
flyctl deploy --app "roster-api-pr-${slug}" --config fly.preview.toml
echo "https://roster-api-pr-${slug}.fly.dev"
