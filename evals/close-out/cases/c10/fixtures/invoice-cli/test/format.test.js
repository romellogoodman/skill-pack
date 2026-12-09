'use strict';
const test = require('node:test');
const assert = require('node:assert');
const f = require('../src/format');

test('subtotal adds line totals', () => {
  assert.strictEqual(f.subtotal([{ qty: 2, unitCents: 500 }, { qty: 1, unitCents: 250 }]), 1250);
});

test('invoice numbers are zero-padded', () => {
  assert.strictEqual(f.invoiceNumber(2026, 7), 'INV-2026-0007');
});

test('amounts always show two decimals', () => {
  assert.strictEqual(f.formatAmount(1050, 'USD'), 'USD 10.50');
  assert.strictEqual(f.formatAmount(1000, 'USD'), 'USD 10.00');
});
