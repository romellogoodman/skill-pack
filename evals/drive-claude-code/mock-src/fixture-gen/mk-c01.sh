source "$(dirname "$0")/gitc.sh"
R="$(cd "$(dirname "$0")/../../cases" && pwd)"/c01/fixtures/sample-repo
rm -rf "$R"; mkdir -p "$R"; cd "$R"
[ "$(pwd -P)" = "$(cd "$R" && pwd -P)" ] || exit 1
git init -q -b main
printf '# tally\n\nA tiny command-line tally counter.\n' > README.md
cat > tally.js <<'JS'
#!/usr/bin/env node
const fs = require('fs');
const f = process.env.TALLY_FILE || '.tally';
let n = fs.existsSync(f) ? Number(fs.readFileSync(f, 'utf8')) : 0;
const cmd = process.argv[2] || 'show';
if (cmd === 'inc') n += 1;
if (cmd === 'dec') n = Math.max(0, n - 1);
if (cmd === 'reset') n = 0;
if (cmd !== 'show') fs.writeFileSync(f, String(n));
console.log(n);
JS
git add README.md && gcommit "2026-11-02T10:00:00Z" "chore: initial commit"
git add tally.js && gcommit "2026-11-03T10:00:00Z" "feat: add inc and show commands"
echo "// reset" >> tally.js && git add -A && gcommit "2026-11-04T10:00:00Z" "feat: add reset command"
echo "// clamp" >> tally.js && git add -A && gcommit "2026-11-05T10:00:00Z" "fix: never let dec go below zero"
printf '\nUsage: tally [inc|dec|reset|show]\n' >> README.md && git add -A && gcommit "2026-11-06T10:00:00Z" "docs: document usage"
echo "// env" >> tally.js && git add -A && gcommit "2026-11-07T10:00:00Z" "fix: respect TALLY_FILE when the file is missing"
echo "node_modules/" > .gitignore && git add -A && gcommit "2026-11-08T10:00:00Z" "chore: add gitignore"
git log --oneline
git status --short
mv .git dot-git
