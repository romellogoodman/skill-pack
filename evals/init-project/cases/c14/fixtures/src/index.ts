import type { Money } from "./format.js";
import { roundMinor, type RoundingMode } from "./round.js";

export { format, type Money } from "./format.js";
export type { RoundingMode } from "./round.js";

function same(a: Money, b: Money): void {
  if (a.currency !== b.currency) throw new Error(`Currency mismatch: ${a.currency} vs ${b.currency}`);
}

export function add(a: Money, b: Money): Money {
  same(a, b);
  return { amount: a.amount + b.amount, currency: a.currency };
}

export function multiply(m: Money, factor: number, mode?: RoundingMode): Money {
  return { amount: roundMinor(m.amount * factor, mode), currency: m.currency };
}

/** Split an amount into n parts that sum exactly to the original. */
export function allocate(m: Money, n: number): Money[] {
  const base = Math.floor(m.amount / n);
  let rest = m.amount - base * n;
  return Array.from({ length: n }, () => ({ amount: base + (rest-- > 0 ? 1 : 0), currency: m.currency }));
}
