const BASE = import.meta.env?.VITE_NOTES_API ?? "/api";

/**
 * Send a batch of ops. Resolves with one result per op, in order:
 *   { ok: true }
 *   { ok: false, conflict: true, serverNote }   the server has a newer copy (HTTP 409 for that op)
 * Rejects if the request itself failed (network error or 5xx), in which case
 * nothing in the batch was applied.
 */
export async function sendBatch(ops) {
  const res = await fetch(`${BASE}/notes/batch`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ops }),
  });
  if (!res.ok) throw new Error(`batch failed: ${res.status}`);
  const { results } = await res.json();
  return results;
}
