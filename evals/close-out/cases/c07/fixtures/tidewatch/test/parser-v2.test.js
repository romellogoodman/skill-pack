'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { parse } = require('../src/parser-v2');

test('v2 applies the datum offset', () => {
  const rows = parse({ predictions: [{ t: '2026-12-01 04:12', v: '1.00', datum: 'NAVD88' }] }, { NAVD88: 5.5 });
  assert.strictEqual(rows[0].height, 6.5);
});

test('v2 leaves MLLW heights alone', () => {
  const rows = parse({ predictions: [{ t: '2026-12-01 04:12', v: '9.81', datum: 'MLLW' }] });
  assert.strictEqual(rows[0].height, 9.81);
});
