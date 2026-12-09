'use strict';

// Sum a column of values read from a CSV export.
// Blank cells (empty or whitespace) are skipped rather than counted as NaN.
function sum(values) {
  return values
    .filter((v) => String(v).trim() !== '')
    .reduce((total, v) => total + Number(v), 0);
}

function parseLine(line) {
  return line.split(',').map((cell) => cell.trim());
}

module.exports = { sum, parseLine };
