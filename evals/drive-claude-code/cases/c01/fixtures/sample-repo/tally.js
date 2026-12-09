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
// reset
// clamp
// env
