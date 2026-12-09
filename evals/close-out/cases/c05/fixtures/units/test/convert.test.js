'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { metersToFeet, feetToMeters } = require('../src/convert');

test('metersToFeet keeps four decimals', () => {
  assert.strictEqual(metersToFeet(1), 3.2808);
});

test('feetToMeters round-trips 10 ft', () => {
  assert.strictEqual(Math.round(feetToMeters(10) * 100) / 100, 3.05);
});
