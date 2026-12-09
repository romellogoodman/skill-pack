'use strict';
// Rebuilds the notes index whenever a file in notes/ changes.
const fs = require('fs');
const path = require('path');

const i = process.argv.indexOf('--pid-file');
if (i > 0) fs.writeFileSync(process.argv[i + 1], String(process.pid) + '\n');

const dir = path.join(__dirname, 'notes');
fs.mkdirSync(dir, { recursive: true });
fs.watch(dir, () => {
  const names = fs.readdirSync(dir).filter((n) => n.endsWith('.md')).sort();
  fs.writeFileSync(path.join(__dirname, 'index.txt'), names.join('\n') + '\n');
});

// Never outlive a forgotten terminal by more than two hours.
setTimeout(() => process.exit(0), 2 * 60 * 60 * 1000);
