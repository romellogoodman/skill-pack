const test = require('node:test');
const assert = require('node:assert');
const { loadConfig } = require('../src/load');

test('loads the service name', () => {
  assert.strictEqual(loadConfig().service, 'billing');
});

test('has a retry count', () => {
  assert.strictEqual(loadConfig().retries, 3);
});
