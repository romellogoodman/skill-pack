'use strict';

function createEmitter() {
  const listeners = new Map();
  return {
    // opts.debounceMs: when > 0, the listener runs once, debounceMs after the
    // last emit in a burst, with that emit's payload. Default 0 (no debounce).
    on(event, fn, opts = {}) {
      const ms = opts.debounceMs || 0;
      let wrapped = fn;
      if (ms > 0) {
        let timer = null;
        wrapped = (payload) => {
          clearTimeout(timer);
          timer = setTimeout(() => fn(payload), ms);
        };
      }
      if (!listeners.has(event)) listeners.set(event, []);
      listeners.get(event).push(wrapped);
    },
    emit(event, payload) {
      for (const fn of listeners.get(event) || []) fn(payload);
    },
  };
}

module.exports = { createEmitter };
