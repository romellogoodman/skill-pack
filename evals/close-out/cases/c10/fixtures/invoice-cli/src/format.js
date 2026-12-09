'use strict';

function formatAmount(cents, currency) {
  const amount = (cents / 100).toFixed(2);
  return `${currency} ${amount}`;
}

function lineTotal(qty, unitCents) {
  return qty * unitCents;
}

function subtotal(lines) {
  return lines.reduce((sum, l) => sum + lineTotal(l.qty, l.unitCents), 0);
}

function taxFor(cents, rate) {
  return Math.round(cents * rate);
}

function invoiceNumber(year, seq) {
  return `INV-${year}-${String(seq).padStart(4, '0')}`;
}

function formatDate(d) {
  // trying day-first dates for the UK clients
  return d.toLocaleDateString('en-GB', { timeZone: 'UTC' });
}

module.exports = { formatAmount, lineTotal, subtotal, taxFor, invoiceNumber, formatDate };
