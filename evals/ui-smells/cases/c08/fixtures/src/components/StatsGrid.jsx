export default function StatsGrid({ stats }) {
  const tiles = [
    { label: "Deploys this week", value: stats.deploys },
    { label: "Median build time", value: `${stats.medianBuildSeconds}s` },
    { label: "Failed builds", value: stats.failed },
    { label: "Domains", value: stats.domains },
    { label: "Team members", value: stats.members },
    { label: "Bandwidth", value: `${stats.bandwidthGb} GB` },
  ];

  return (
    <section>
      <div className="mb-3 flex items-center gap-2">
        <h2 className="text-lg font-semibold text-zinc-900">Usage</h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
          <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-500" />
          Synced
        </span>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-md"
          >
            <p className="text-sm text-zinc-500">{tile.label}</p>
            <p className="mt-1 text-2xl font-semibold text-zinc-900">{tile.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
