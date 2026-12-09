'use strict';
// Renders the example shapes to out/*.svg; fails if any output is empty.
const fs = require('fs');
const path = require('path');
const kit = require('../src/plotkit');
const square = [[0, 0], [10, 0], [10, 10], [0, 10]];
const shapes = { square, moved: kit.translate(square, 5, 5), big: kit.scale(square, 2) };
fs.mkdirSync(path.join(__dirname, '..', 'out'), { recursive: true });
for (const [name, pts] of Object.entries(shapes)) {
  const d = 'M' + pts.map((p) => p.map((n) => n.toFixed(2)).join(' ')).join(' L') + ' Z';
  if (!pts.length) throw new Error(`${name}: empty`);
  fs.writeFileSync(path.join(__dirname, '..', 'out', `${name}.svg`), `<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>\n`);
}
console.log(`rendered ${Object.keys(shapes).length} examples`);
