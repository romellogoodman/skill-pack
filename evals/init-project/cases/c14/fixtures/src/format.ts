import { EXPONENT } from "./currencies.js";

export interface Money {
  amount: number;
  currency: string;
}

export function format(m: Money, locale = "en-US"): string {
  const exp = EXPONENT[m.currency];
  if (exp === undefined) throw new Error(`Unknown currency ${m.currency}`);
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: m.currency,
    minimumFractionDigits: exp,
    maximumFractionDigits: exp,
  }).format(m.amount / 10 ** exp);
}
