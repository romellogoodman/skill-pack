import { useEffect, useState } from 'react';
import { formatDate } from '@fieldnote/utils';
import { formatMoney } from '../lib/money';

type Invoice = { id: string; client: string; issuedOn: string; totalPence: number };

export function Invoices() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/invoices', { signal: controller.signal })
      .then((response) => response.json())
      .then((body) => setInvoices(body.invoices))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <section>
      <h2>Invoices</h2>
      <table>
        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice.id}>
              <td>{invoice.client}</td>
              <td>{formatDate(invoice.issuedOn)}</td>
              <td>{formatMoney(invoice.totalPence)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
