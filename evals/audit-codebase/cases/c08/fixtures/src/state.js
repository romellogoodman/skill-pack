function deepClone(value) {
  if (Array.isArray(value)) {
    return value.map(deepClone);
  }
  if (value instanceof Date) {
    return new Date(value.getTime());
  }
  if (value && typeof value === 'object') {
    const copy = {};
    for (const key of Object.keys(value)) {
      copy[key] = deepClone(value[key]);
    }
    return copy;
  }
  return value;
}

const state = {
  checkins: [],
};

export function addCheckin(checkin) {
  state.checkins.push(checkin);
}

export function getCheckins() {
  return deepClone(state.checkins);
}
