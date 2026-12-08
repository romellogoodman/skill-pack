const tones = {
  ok: "bg-emerald-50 text-emerald-700",
  busy: "bg-amber-50 text-amber-800",
  error: "bg-red-50 text-red-700",
};

const dots = {
  ok: "bg-emerald-500",
  busy: "bg-amber-500",
  error: "bg-red-500",
};

export default function StatusPill({ label = "Active", tone = "ok", live = true }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${tones[tone]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dots[tone]} ${live ? "animate-breathe" : ""}`} />
      {label}
    </span>
  );
}
