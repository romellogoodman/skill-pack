import PDFDocument from "pdfkit";
import { computeTotals } from "./totals.js";
import { templates, type TemplateName } from "./templates/index.js";
import type { Invoice } from "./types.js";

export type { Invoice, LineItem } from "./types.js";

export interface RenderOptions {
  template?: TemplateName;
}

export async function renderInvoice(invoice: Invoice, opts: RenderOptions = {}): Promise<Buffer> {
  const doc = new PDFDocument({ size: "A4", margin: 48 });
  const chunks: Buffer[] = [];
  doc.on("data", (c: Buffer) => chunks.push(c));
  const done = new Promise<void>((resolve) => doc.on("end", resolve));

  const draw = templates[opts.template ?? "standard"];
  draw(doc, invoice, computeTotals(invoice));
  doc.end();
  await done;
  return Buffer.concat(chunks);
}
