'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { slugify } = require('../src/slug');

test('slugify basic titles', () => {
  assert.strictEqual(slugify('Hello, World!'), 'hello-world');
});

test('slugify strips accents', () => {
  assert.strictEqual(slugify('Café Müller reopens'), 'cafe-muller-reopens');
});
