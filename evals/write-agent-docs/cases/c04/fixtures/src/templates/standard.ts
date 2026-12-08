import type PDFKit from "pdfkit";
import type { Totals } from "../totals.js";
import type { Invoice } from "../types.js";

const money = (minor: number, currency: string) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency }).format(minor / 100);

export function drawStandard(doc: PDFKit.PDFDocument, invoice: Invoice, totals: Totals): void {
  doc.fontSize(20).text(`Invoice ${invoice.number}`);
  doc.fontSize(10).text(`Issued ${invoice.issuedOn}`).moveDown();
  doc.text(invoice.customer.name);
  for (const line of invoice.customer.address) doc.text(line);
  doc.moveDown();
  for (const item of invoice.items) {
    doc.text(`${item.quantity} x ${item.description}`, { continued: true });
    doc.text(money(item.quantity * item.unitPriceMinor, invoice.currency), { align: "right" });
  }
  doc.moveDown();
  doc.text(`Net ${money(totals.netMinor, invoice.currency)}`, { align: "right" });
  doc.text(`VAT ${money(totals.vatMinor, invoice.currency)}`, { align: "right" });
  doc.fontSize(12).text(`Total ${money(totals.grossMinor, invoice.currency)}`, { align: "right" });
}
