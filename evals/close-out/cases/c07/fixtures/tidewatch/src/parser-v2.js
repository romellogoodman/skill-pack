'use strict';

// Parse the newer NOAA response, which reports the datum per prediction.
// Heights are converted to MLLW using the station offset when the datum differs.
function parse(json, offsets = {}) {
  return json.predictions.map((p) => {
    const off = p.datum && p.datum !== 'MLLW' ? offsets[p.datum] || 0 : 0;
    return { time: p.t, height: Number(p.v) + off, datum: 'MLLW' };
  });
}

module.exports = { parse };
