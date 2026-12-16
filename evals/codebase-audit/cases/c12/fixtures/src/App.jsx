import { useEffect, useState } from 'react';
import ShipmentTable from './components/ShipmentTable.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import { PrefsContext } from './context/PrefsContext.jsx';
import { loadShipments } from './data/shipments.js';

export default function App() {
  const [shipments] = useState(() => loadShipments());
  const [loadedAt] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  const [units, setUnits] = useState('kg');
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const secondsAgo = Math.round((now - loadedAt) / 1000);

  return (
    <PrefsContext.Provider value={{ units, setUnits, compact, setCompact }}>
      <header className="app-header">
        <h1>Dockside</h1>
        <span>Updated {secondsAgo}s ago</span>
      </header>
      <SummaryCards shipments={shipments} />
      <ShipmentTable shipments={shipments} />
    </PrefsContext.Provider>
  );
}
