"use client";

export function LastUpdated({ at }: { at: number }) {
  const d = new Date(at);
  return (
    <p className="text-sm text-[var(--muted)]">
      Updated {d.getHours()}:{String(d.getMinutes()).padStart(2, "0")}
    </p>
  );
}
