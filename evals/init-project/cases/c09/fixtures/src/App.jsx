import { useState } from "react";

import ElevationChart from "./components/ElevationChart.jsx";
import TrailList from "./components/TrailList.jsx";
import { useTrails } from "./hooks/useTrails.js";

export default function App() {
  const { trails, loading, error } = useTrails();
  const [selectedId, setSelectedId] = useState(null);
  const selected = trails.find((trail) => trail.id === selectedId) ?? null;

  return (
    <main className="layout">
      <header className="layout__header">
        <h1 className="layout__title">Switchback</h1>
      </header>
      <aside className="layout__sidebar">
        {loading && <p>Loading trails…</p>}
        {error && <p role="alert">Could not load trails.</p>}
        <TrailList trails={trails} selectedId={selectedId} onSelect={setSelectedId} />
      </aside>
      <section className="layout__detail">
        {selected ? <ElevationChart trail={selected} /> : <p>Pick a trail.</p>}
      </section>
    </main>
  );
}
