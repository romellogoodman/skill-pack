'use strict';

const FT_PER_M = 3.28084;

function round(n, places) {
  const f = 10 ** places;
  return Math.round(n * f) / f;
}

// Map labels show two decimals; anything finer is noise on a trail sign.
function metersToFeet(m) {
  return round(m * FT_PER_M, 2);
}

function feetToMeters(ft) {
  return round(ft / FT_PER_M, 2);
}

module.exports = { metersToFeet, feetToMeters };
