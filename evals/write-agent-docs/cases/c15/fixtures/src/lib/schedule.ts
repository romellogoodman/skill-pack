export type Shift = { id: string; staffId: string; start: string; end: string };

// Shifts are half-open intervals [start, end): a shift ending at 17:00 does
// not overlap one starting at 17:00.
export function overlaps(a: Pick<Shift, "start" | "end">, b: Pick<Shift, "start" | "end">): boolean {
  return Date.parse(a.start) < Date.parse(b.end) && Date.parse(b.start) < Date.parse(a.end);
}
