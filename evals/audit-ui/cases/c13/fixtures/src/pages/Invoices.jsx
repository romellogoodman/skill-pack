import Button from "../ui/Button";
import Money from "../ui/Money";
import SectionHeader from "../ui/SectionHeader";
import StatusPill from "../ui/StatusPill";

export default function Invoices({ invoices, onRemind }) {
  return (
    <section>
      <SectionHeader kicker="05 — Billing // Ledger" title="Invoices" />

      <table className="w-full text-left text-sm">
        <thead className="border-b border-zinc-200 text-zinc-500">
          <tr>
            <th className="py-2 font-medium">Invoice</th>
            <th className="py-2 font-medium">Member</th>
            <th className="py-2 font-medium">Due</th>
            <th className="py-2 text-right font-medium">Amount</th>
            <th className="py-2" />
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv) => (
            <tr key={inv.number} className="border-b border-zinc-100">
              <td className="py-2 font-mono text-xs">{inv.number}</td>
              <td className="py-2 text-ink">{inv.member}</td>
              <td className="py-2">{inv.due}</td>
              <td className="py-2 text-right">
                <Money pence={inv.pence} />
              </td>
              <td className="py-2 text-right">
                {inv.overdue && (
                  <span className="inline-flex items-center gap-3">
                    <StatusPill label="Overdue" tone="error" live={false} />
                    <Button variant="secondary" onClick={() => onRemind(inv.number)}>
                      Send reminder
                    </Button>
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
