import { useCallback, useMemo } from 'react';
import { usePrefs } from '../context/PrefsContext.jsx';

export default function Toolbar({ query, onQuery, count }) {
  const { units, setUnits, compact, setCompact } = usePrefs();

  const label = useMemo(() => `${count.toLocaleString('en-GB')} shipments`, [count]);

  const clear = useCallback(() => {
    onQuery('');
  }, [onQuery]);

  return (
    <div className="toolbar">
      <label>
        Search{' '}
        <input type="search" value={query} onChange={(event) => onQuery(event.target.value)} />
      </label>
      <button type="button" onClick={clear}>
        Clear
      </button>
      <label>
        Weight in{' '}
        <select value={units} onChange={(event) => setUnits(event.target.value)}>
          <option value="kg">kilograms</option>
          <option value="t">tonnes</option>
        </select>
      </label>
      <label>
        <input type="checkbox" checked={compact} onChange={(event) => setCompact(event.target.checked)} /> Compact
      </label>
      <span>{label}</span>
    </div>
  );
}
