'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

test('resize reaches layout', async () => {
  const sizes = [];
  const app = createApp((s) => sizes.push(s));
  app.resize(800);
  await new Promise((r) => setTimeout(r, 120));
  assert.deepStrictEqual(sizes, [800]);
});
