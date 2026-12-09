'use strict';

const { createEmitter } = require('../../signal-core/src/emitter');

function createApp(layout) {
  const events = createEmitter();
  events.on('resize', layout, { debounceMs: 50 });
  return { resize: (size) => events.emit('resize', size), events };
}

module.exports = { createApp };
