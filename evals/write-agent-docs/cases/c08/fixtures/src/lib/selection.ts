import type { Seat } from './layout';

/** Toggle a hold. Sold seats never change; that rule lives here, not in the UI. */
export function toggleHold(seats: Seat[], id: string): Seat[] {
  return seats.map((seat) => {
    if (seat.id !== id || seat.state === 'sold') return seat;
    return { ...seat, state: seat.state === 'held' ? 'free' : 'held' };
  });
}

export function heldSeats(seats: Seat[]): Seat[] {
  return seats.filter((seat) => seat.state === 'held');
}
