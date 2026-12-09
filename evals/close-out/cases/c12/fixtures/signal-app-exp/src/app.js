'use strict';

const { createEmitter } = require('../../signal-core/src/emitter');

function createApp(layout) {
  const events = createEmitter();
  // experiment: throttle resize to one call per 100ms
  let last = 0;
  events.on('resize', (s) => { const now = Date.now(); if (now - last > 100) { last = now; layout(s); } });
  return { resize: (size) => events.emit('resize', size), events };
}

module.exports = { createApp };
