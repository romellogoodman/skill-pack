export async function fetchTides(stationId, signal) {
  const params = new URLSearchParams({ station: stationId, days: '2' });
  const response = await fetch(`/api/tides?${params}`, { signal });
  if (!response.ok) {
    throw new Error(`Tide request failed: ${response.status}`);
  }
  const body = await response.json();
  return body.predictions;
}

export function nextHighTide(tides, now) {
  return tides.find((tide) => tide.type === 'high' && Date.parse(tide.time) > now) ?? null;
}
