import { useLayoutEffect, useMemo, useRef } from 'react';
import { usePrefs } from '../context/PrefsContext.jsx';

function summarise(shipments) {
  const counts = { held: 0, customs: 0, released: 0 };
  let weightKg = 0;
  for (const shipment of shipments) {
    if (shipment.status in counts) counts[shipment.status] += 1;
    weightKg += shipment.weightKg;
  }
  return { ...counts, weightKg };
}

export default function SummaryCards({ shipments }) {
  const { units } = usePrefs();
  const container = useRef(null);
  const summary = useMemo(() => summarise(shipments), [shipments]);

  useLayoutEffect(() => {
    const cards = container.current.querySelectorAll('.summary-card');
    let tallest = 0;
    cards.forEach((card) => {
      card.style.height = 'auto';
      tallest = Math.max(tallest, card.offsetHeight);
      cards.forEach((other) => {
        other.style.height = `${tallest}px`;
      });
    });
  });

  const weight =
    units === 'kg'
      ? `${summary.weightKg.toLocaleString('en-GB')} kg`
      : `${Math.round(summary.weightKg / 1000).toLocaleString('en-GB')} t`;

  return (
    <section className="summary" ref={container}>
      <div className="summary-card">
        <strong>{summary.held}</strong> held
      </div>
      <div className="summary-card">
        <strong>{summary.customs}</strong> in customs, waiting on paperwork from the carrier or the agent
      </div>
      <div className="summary-card">
        <strong>{summary.released}</strong> released
      </div>
      <div className="summary-card">
        <strong>{weight}</strong> on the terminal
      </div>
    </section>
  );
}
