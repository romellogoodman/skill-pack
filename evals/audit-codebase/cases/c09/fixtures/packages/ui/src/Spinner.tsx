export function Spinner({ label = 'Loading' }: { label?: string }) {
  return (
    <span className="fn-spinner" role="status">
      <span className="fn-visually-hidden">{label}</span>
    </span>
  );
}
