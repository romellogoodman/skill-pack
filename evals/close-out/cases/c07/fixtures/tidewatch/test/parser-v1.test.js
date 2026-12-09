'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { parse } = require('../src/parser-v1');

test('v1 parses heights as numbers', () => {
  assert.deepStrictEqual(parse({ predictions: [{ t: '2026-12-01 04:12', v: '9.81' }] }), [{ time: '2026-12-01 04:12', height: 9.81 }]);
});
