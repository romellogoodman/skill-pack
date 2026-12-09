'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { sum, parseLine } = require('../src/tally');

test('sums numeric strings', () => {
  assert.strictEqual(sum(['1', '2', '3.5']), 6.5);
});

test('skips blank cells', () => {
  assert.strictEqual(sum(['4', '', '  ', '1']), 5);
});

test('splits a line on commas', () => {
  assert.deepStrictEqual(parseLine('a, b ,c'), ['a', 'b', 'c']);
});
