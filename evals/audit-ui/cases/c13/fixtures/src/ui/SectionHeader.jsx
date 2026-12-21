export default function SectionHeader({ kicker, title, children }) {
  return (
    <header className="mb-6 flex items-end justify-between gap-4">
      <div>
        {kicker && (
          <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-500">
            {kicker}
          </p>
        )}
        <h2 className="text-2xl font-semibold text-ink">{title}</h2>
      </div>
      {children}
    </header>
  );
}
