import { readFile } from "node:fs/promises";
import pdf from "pdf-parse";
import { expect, it } from "vitest";
import { renderInvoice } from "../../src/index.js";

it("standard template matches the golden text", async () => {
  const buffer = await renderInvoice({
    number: "INV-1042",
    issuedOn: "2026-05-01",
    currency: "GBP",
    customer: { name: "Acme Ltd", address: ["1 High Street", "Leeds LS1 4AP"] },
    items: [{ description: "Annual licence", quantity: 2, unitPriceMinor: 45000, vatRate: 20 }],
  });
  const { text } = await pdf(buffer);
  const golden = await readFile(new URL("./golden/standard.txt", import.meta.url), "utf8");
  expect(text.trim()).toBe(golden.trim());
});
