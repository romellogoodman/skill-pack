import type { Invoice } from "../types";
import { formatDate, formatMoney } from "../lib/format";
import { deleteInvoice } from "../lib/api";

type InvoiceRowProps = {
  invoice: Invoice;
  onDeleted: (id: string) => void;
};

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
    </svg>
  );
}

export function InvoiceRow({ invoice, onDeleted }: InvoiceRowProps) {
  async function remove(e: React.MouseEvent) {
    e.stopPropagation();
    await deleteInvoice(invoice.id);
    onDeleted(invoice.id);
  }

  return (
    <tr
      className="cursor-pointer border-b hover:bg-gray-50"
      onClick={() => (window.location.href = `/invoices/${invoice.id}`)}
    >
      <td className="px-3 py-2">{invoice.customer}</td>
      <td className="px-3 py-2">{formatDate(invoice.issuedAt)}</td>
      <td className="px-3 py-2 text-right">{formatMoney(invoice.amountCents)}</td>
      <td className="px-3 py-2 capitalize">{invoice.status}</td>
      <td className="px-3 py-2 text-right">
        <button
          type="button"
          onClick={remove}
          className="rounded p-1 text-gray-500 hover:bg-gray-200 hover:text-red-700 focus-visible:ring-2 focus-visible:ring-red-600"
        >
          <TrashIcon />
        </button>
      </td>
    </tr>
  );
}
