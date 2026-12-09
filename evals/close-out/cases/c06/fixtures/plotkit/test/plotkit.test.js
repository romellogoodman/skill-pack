'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { translate, scale, rotate } = require('../src/plotkit');

test('translate', () => {
  assert.deepStrictEqual(translate([[0, 0], [1, 2]], 1, 1), [[1, 1], [2, 3]]);
});

test('scale', () => {
  assert.deepStrictEqual(scale([[1, 2]], 3), [[3, 6]]);
});

test('rotate 90 degrees', () => {
  const [[x, y]] = rotate([[1, 0]], 90);
  assert.ok(Math.abs(x) < 1e-9 && Math.abs(y - 1) < 1e-9);
});
