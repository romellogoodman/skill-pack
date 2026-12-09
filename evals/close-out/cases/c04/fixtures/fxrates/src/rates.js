'use strict';

// Rates are quoted as units of `quote` per one unit of `base`.
const RATES = { 'EUR/USD': 1.08, 'GBP/USD': 1.27 };

function convert(amount, from, to) {
  const direct = RATES[`${from}/${to}`];
  if (direct) return amount * direct;
  const inverse = RATES[`${to}/${from}`];
  if (inverse) return amount / inverse;
  throw new Error(`no rate for ${from}/${to}`);
}

module.exports = { convert, RATES };
