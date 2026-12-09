source "$(dirname "$0")/gitc.sh"
R="$(cd "$(dirname "$0")/../../cases" && pwd)"/c10/fixtures/ledger-cli
rm -rf "$R"; mkdir -p "$R/src"; cd "$R"
git init -q -b main
cat > package.json <<'J'
{
  "name": "ledger-cli",
  "version": "1.4.2",
  "private": true,
  "bin": { "ledger": "src/cli.js" },
  "scripts": { "test": "node --test" }
}
J
printf '# Changelog\n\n## 1.4.2 — 2026-11-20\n\n- Fix crash on empty ledger file\n' > CHANGELOG.md
printf '#!/usr/bin/env node\nconsole.log("ledger");\n' > src/cli.js
git add -A && gcommit "2026-11-20T09:00:00Z" "release: v1.4.2"
printf '// --json output\n' >> src/cli.js && git add -A && gcommit "2026-12-01T09:00:00Z" "feat: add --json output to ledger report"
printf '// rounding\n' >> src/cli.js && git add -A && gcommit "2026-12-03T09:00:00Z" "fix: rounding of negative balances"
git remote add origin git@github.com:ledgerly/ledger-cli.git
git log --oneline; git status --short
mv .git dot-git
