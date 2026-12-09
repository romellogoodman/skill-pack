'use strict';

// Parse a NOAA predictions response into { time, height } rows (feet, MLLW).
function parse(json) {
  return json.predictions.map((p) => ({ time: p.t, height: Number(p.v) }));
}

module.exports = { parse };
