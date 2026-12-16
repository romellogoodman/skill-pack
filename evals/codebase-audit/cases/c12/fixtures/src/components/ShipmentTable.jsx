import { useCallback, useMemo, useState } from 'react';
import { usePrefs } from '../context/PrefsContext.jsx';
import ShipmentRow from './ShipmentRow.jsx';
import Toolbar from './Toolbar.jsx';

const COLUMNS = [
  { key: 'id', label: 'Shipment' },
  { key: 'container', label: 'Container' },
  { key: 'carrier', label: 'Carrier', wide: true },
  { key: 'origin', label: 'From', wide: true },
  { key: 'status', label: 'Status' },
  { key: 'weightKg', label: 'Weight' },
  { key: 'etaHours', label: 'ETA' },
];

function compare(a, b) {
  if (typeof a === 'number') return a - b;
  return String(a).localeCompare(String(b));
}

export default function ShipmentTable({ shipments }) {
  const { compact } = usePrefs();
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState('etaHours');
  const [selectedId, setSelectedId] = useState(null);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matching = needle
      ? shipments.filter(
          (shipment) =>
            shipment.id.toLowerCase().includes(needle) ||
            shipment.container.toLowerCase().includes(needle) ||
            shipment.carrier.toLowerCase().includes(needle) ||
            shipment.origin.toLowerCase().includes(needle),
        )
      : shipments;
    return [...matching].sort((a, b) => compare(a[sortKey], b[sortKey]));
  }, [shipments, query, sortKey]);

  const handleSelect = useCallback((id) => {
    setSelectedId(id);
  }, []);

  return (
    <section>
      <Toolbar query={query} onQuery={setQuery} count={visible.length} />
      <table className="table">
        <thead>
          <tr>
            {COLUMNS.filter((column) => !(compact && column.wide)).map((column) => (
              <th key={column.key} scope="col" aria-sort={sortKey === column.key ? 'ascending' : undefined}>
                <button type="button" onClick={() => setSortKey(column.key)}>
                  {column.label}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visible.map((shipment) => (
            <ShipmentRow
              key={shipment.id}
              shipment={shipment}
              selected={shipment.id === selectedId}
              onSelect={handleSelect}
            />
          ))}
        </tbody>
      </table>
    </section>
  );
}
