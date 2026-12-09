'use strict';

const v1 = require('./parser-v1');
const v2 = require('./parser-v2');

// v1 stays the default; set TIDE_PARSER=v2 to try the new parser.
function parsePredictions(json, offsets) {
  if (process.env.TIDE_PARSER === 'v2') return v2.parse(json, offsets);
  return v1.parse(json);
}

module.exports = { parsePredictions };
