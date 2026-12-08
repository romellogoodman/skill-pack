import type PDFKit from "pdfkit";
import type { Totals } from "../totals.js";
import type { Invoice } from "../types.js";
import { drawStandard } from "./standard.js";

export type Template = (doc: PDFKit.PDFDocument, invoice: Invoice, totals: Totals) => void;

export const templates = {
  standard: drawStandard,
} satisfies Record<string, Template>;

export type TemplateName = keyof typeof templates;
