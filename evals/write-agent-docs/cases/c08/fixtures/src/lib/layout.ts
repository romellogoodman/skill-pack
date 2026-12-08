export type SeatState = 'free' | 'held' | 'sold';

export interface Seat {
  id: string;
  row: string;
  number: number;
  state: SeatState;
}

export interface Layout {
  name: string;
  seats: Seat[];
}

export function buildRow(row: string, count: number, sold: number[] = []): Seat[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${row}${i + 1}`,
    row,
    number: i + 1,
    state: sold.includes(i + 1) ? 'sold' : 'free',
  }));
}

export const demoLayout: Layout = {
  name: 'Main auditorium',
  seats: [...buildRow('A', 12, [5, 6]), ...buildRow('B', 14), ...buildRow('C', 14, [1, 14])],
};
