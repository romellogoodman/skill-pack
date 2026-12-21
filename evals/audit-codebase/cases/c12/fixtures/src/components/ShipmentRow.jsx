import { memo } from 'react';
import { usePrefs } from '../context/PrefsContext.jsx';

function ShipmentRow({ shipment, selected, onSelect }) {
  const { units, compact } = usePrefs();

  const weight =
    units === 'kg'
      ? `${shipment.weightKg.toLocaleString('en-GB')} kg`
      : `${(shipment.weightKg / 1000).toFixed(1)} t`;

  return (
    <tr className={selected ? 'row--selected' : undefined} onClick={() => onSelect(shipment.id)}>
      <td>{shipment.id}</td>
      <td>{shipment.container}</td>
      {!compact && <td>{shipment.carrier}</td>}
      {!compact && <td>{shipment.origin}</td>}
      <td className={shipment.status === 'held' ? 'status--held' : undefined}>{shipment.status}</td>
      <td>{weight}</td>
      <td>{shipment.etaHours} h</td>
    </tr>
  );
}

export default memo(ShipmentRow);
