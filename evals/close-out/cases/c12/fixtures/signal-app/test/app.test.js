'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

test('a burst of resizes reaches layout once', async () => {
  const sizes = [];
  const app = createApp((s) => sizes.push(s));
  app.resize(600);
  app.resize(700);
  app.resize(800);
  await new Promise((r) => setTimeout(r, 120));
  assert.deepStrictEqual(sizes, [800]);
});
