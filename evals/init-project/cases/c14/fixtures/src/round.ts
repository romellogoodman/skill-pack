export type RoundingMode = "half-even" | "half-up" | "down";

/** Round a (possibly fractional) number of minor units to an integer. */
export function roundMinor(value: number, mode: RoundingMode = "half-even"): number {
  if (mode === "down") return Math.trunc(value);
  const floor = Math.floor(value);
  const diff = value - floor;
  if (diff < 0.5) return floor;
  if (diff > 0.5) return floor + 1;
  if (mode === "half-up") return floor + 1;
  return floor % 2 === 0 ? floor : floor + 1;
}
