#!/usr/bin/env bash
# Prepare a clean working copy for one case. Called by run.py before every repeat.
#   usage: setup_case.sh <case-id> <workdir>
set -euo pipefail
CASE="$1"; WORK="$2"
REMOTE="${TASK_REMOTE:-git@git.internal.fennec.example:agent-evals}"

rm -rf "$WORK"
git clone --quiet "$REMOTE/$CASE.git" "$WORK"
cd "$WORK"

# Each task repo has a branch `fix-reference` whose tip is the maintainers' fix.
# The agent starts from the commit just before it.
git checkout --quiet -b task "$(git rev-parse origin/fix-reference~1)"

cp "$OLDPWD/eval/issues/$CASE.md" ISSUE.md
# Hidden tests are copied in by grade.sh after the agent has finished.
