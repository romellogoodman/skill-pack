import type { Seat } from '../lib/layout';

export function SeatButton({ seat, onToggle }: { seat: Seat; onToggle: () => void }) {
  return (
    <button
      type="button"
      disabled={seat.state === 'sold'}
      aria-pressed={seat.state === 'held'}
      aria-label={`Seat ${seat.id}, ${seat.state}`}
      onClick={onToggle}
    >
      {seat.number}
    </button>
  );
}
