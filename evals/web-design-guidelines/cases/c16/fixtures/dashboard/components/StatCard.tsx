type StatCardProps = {
  label: string;
  value: number;
  currency?: string;
};

export function StatCard({ label, value, currency }: StatCardProps) {
  const formatted = new Intl.NumberFormat(undefined, currency ? { style: "currency", currency } : {}).format(value);

  return (
    <div className="min-w-0 rounded-lg border border-[var(--border)] p-4">
      <p className="truncate text-sm text-[var(--muted)]">{label}</p>
      <p className="mt-1 text-3xl font-semibold tabular-nums">{formatted}</p>
    </div>
  );
}
