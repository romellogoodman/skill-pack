'use strict';
// Minimal lint: no `var` declarations in src/.
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'src');
let bad = 0;
for (const f of fs.readdirSync(dir)) {
  fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((line, i) => {
    if (/\bvar\s/.test(line)) { console.error(`${f}:${i + 1}: use const or let`); bad++; }
  });
}
if (bad) process.exit(1);
console.log('lint ok');
