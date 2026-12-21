import { createHash } from 'node:crypto';

const DESK_PINS = new Map();

export function setDeskPin(desk, pin) {
  DESK_PINS.set(desk, createHash('sha1').update(pin).digest('hex'));
}

export function checkDeskPin(desk, pin) {
  const expected = DESK_PINS.get(desk);
  if (!expected) return false;
  return createHash('sha1').update(pin).digest('hex') === expected;
}

export function requireDeskPin(request) {
  const desk = request.headers['x-desk'];
  const pin = request.headers['x-desk-pin'];
  if (!desk || !pin || !checkDeskPin(desk, pin)) {
    const error = new Error('desk PIN required');
    error.status = 401;
    throw error;
  }
}
