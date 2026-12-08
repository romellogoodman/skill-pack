import { useState } from 'react';

import type { Layout } from '../lib/layout';
import { heldSeats, toggleHold } from '../lib/selection';

import { SeatButton } from './SeatButton';

export function SeatMap({ layout }: { layout: Layout }) {
  const [seats, setSeats] = useState(layout.seats);
  const rows = [...new Set(seats.map((s) => s.row))];

  return (
    <section aria-label={layout.name}>
      {rows.map((row) => (
        <div key={row} role="group" aria-label={`Row ${row}`}>
          {seats
            .filter((s) => s.row === row)
            .map((seat) => (
              <SeatButton
                key={seat.id}
                seat={seat}
                onToggle={() => setSeats((prev) => toggleHold(prev, seat.id))}
              />
            ))}
        </div>
      ))}
      <p>{heldSeats(seats).length} seats held</p>
    </section>
  );
}
