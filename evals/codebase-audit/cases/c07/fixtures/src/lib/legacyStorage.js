const V1_KEY = 'pulse.layout';
const V2_KEY = 'pulseboard:layout';

export function migrateV1Layout() {
  const raw = localStorage.getItem(V1_KEY);
  if (!raw) return false;

  try {
    const old = JSON.parse(raw);
    const widgets = old.tiles.map((tile) => tile.kind);
    localStorage.setItem(V2_KEY, JSON.stringify({ widgets }));
    localStorage.removeItem(V1_KEY);
    return true;
  } catch {
    return false;
  }
}

export function readLayout() {
  const raw = localStorage.getItem(V2_KEY);
  return raw ? JSON.parse(raw) : null;
}
