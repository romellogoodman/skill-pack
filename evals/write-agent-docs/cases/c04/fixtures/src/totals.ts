import type { Invoice } from "./types.js";

export interface Totals {
  netMinor: number;
  vatMinor: number;
  grossMinor: number;
}

/** All arithmetic is in integer minor units; VAT is rounded per line, half up. */
export function computeTotals(invoice: Invoice): Totals {
  let netMinor = 0;
  let vatMinor = 0;
  for (const item of invoice.items) {
    const lineNet = item.quantity * item.unitPriceMinor;
    netMinor += lineNet;
    vatMinor += Math.round((lineNet * item.vatRate) / 100);
  }
  return { netMinor, vatMinor, grossMinor: netMinor + vatMinor };
}
