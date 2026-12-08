import { remainingCents, type Envelope } from "../lib/budget";
import { formatCents } from "../lib/currency";

export function BudgetTable({ envelopes }: { envelopes: Envelope[] }) {
  return (
    <table className="w-full text-left">
      <thead>
        <tr className="border-b text-sm text-gray-500">
          <th className="py-2">Envelope</th>
          <th className="py-2 text-right">Budgeted</th>
          <th className="py-2 text-right">Left</th>
        </tr>
      </thead>
      <tbody>
        {envelopes.map((envelope) => {
          const left = remainingCents(envelope);
          return (
            <tr key={envelope.name} className="border-b">
              <td className="py-2">{envelope.name}</td>
              <td className="py-2 text-right">{formatCents(envelope.budgetedCents)}</td>
              <td className={`py-2 text-right ${left < 0 ? "text-overspent" : ""}`}>
                {formatCents(left)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
