export function reconcile(ledger, settlements, now = new Date()) {
  const cutoff = new Date(now);
  cutoff.setHours(0, 0, 0, 0);
  const open = ledger.filter((e) => new Date(e.postedAt) < cutoff);
  const byRef = new Map(settlements.map((s) => [s.ref, s]));
  return open.map((e) => ({ ref: e.ref, matched: byRef.has(e.ref) }));
}
