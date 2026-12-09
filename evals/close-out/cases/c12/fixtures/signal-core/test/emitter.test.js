'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { createEmitter } = require('../src/emitter');

test('emit calls listeners in order', () => {
  const e = createEmitter();
  const seen = [];
  e.on('x', (p) => seen.push(`a${p}`));
  e.on('x', (p) => seen.push(`b${p}`));
  e.emit('x', 1);
  assert.deepStrictEqual(seen, ['a1', 'b1']);
});

test('debounced listener runs once after a burst', async () => {
  const e = createEmitter();
  const seen = [];
  e.on('x', (p) => seen.push(p), { debounceMs: 20 });
  e.emit('x', 1);
  e.emit('x', 2);
  e.emit('x', 3);
  assert.deepStrictEqual(seen, []);
  await new Promise((r) => setTimeout(r, 50));
  assert.deepStrictEqual(seen, [3]);
});
