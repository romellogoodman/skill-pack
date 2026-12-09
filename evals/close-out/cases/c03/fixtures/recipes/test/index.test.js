'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { renderCard } = require('../src/index');

test('renders title and servings', () => {
  const out = renderCard({ title: 'Dal', serves: 4, ingredients: [{ qty: 1, unit: 'cup', name: 'lentils' }] });
  assert.match(out, /^# Dal\nServes 4/);
});
