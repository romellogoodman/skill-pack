import { describe, expect, it } from "vitest";
import { computeTotals } from "../src/totals.js";

describe("computeTotals", () => {
  it("rounds VAT per line, half up", () => {
    const totals = computeTotals({
      number: "INV-1",
      issuedOn: "2026-05-01",
      currency: "EUR",
      customer: { name: "Acme", address: [] },
      items: [
        { description: "Widget", quantity: 3, unitPriceMinor: 333, vatRate: 20 },
        { description: "Gasket", quantity: 1, unitPriceMinor: 125, vatRate: 5 },
      ],
    });
    expect(totals).toEqual({ netMinor: 1124, vatMinor: 206, grossMinor: 1330 });
  });
});
