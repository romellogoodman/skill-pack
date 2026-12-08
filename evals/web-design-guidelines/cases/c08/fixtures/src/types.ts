export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue";

export type Invoice = {
  id: string;
  customer: string;
  amountCents: number;
  issuedAt: string; // ISO date
  status: InvoiceStatus;
};
