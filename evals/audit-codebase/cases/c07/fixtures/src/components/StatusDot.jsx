const LABELS = { ok: 'Up', warn: 'Degraded', down: 'Down' };

export default function StatusDot({ status }) {
  return (
    <span className={`dot dot--${status}`} role="img" aria-label={LABELS[status] ?? 'Unknown'} />
  );
}
