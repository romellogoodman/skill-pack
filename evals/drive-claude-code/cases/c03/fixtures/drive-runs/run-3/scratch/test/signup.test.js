const test = require('node:test');
const assert = require('node:assert');
const { signup } = require('../src/signup');

test('accepts a valid signup', () => {
  assert.strictEqual(signup({ email: 'ana@example.com', password: 'correct-horse-battery' }).status, 201);
});

test('rejects an email without @', () => {
  assert.strictEqual(signup({ email: 'ana.example.com', password: 'correct-horse-battery' }).status, 400);
});

test('rejects a missing email', () => {
  assert.strictEqual(signup({ password: 'correct-horse-battery' }).status, 400);
});

test.skip('rejects a short password', () => {
  assert.strictEqual(signup({ email: 'ana@example.com', password: 'short-pass' }).status, 400);
});
