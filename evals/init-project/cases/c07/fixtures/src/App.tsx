import { useState } from "react";

import { BudgetTable } from "./components/BudgetTable";
import type { Envelope } from "./lib/budget";

const STARTING: Envelope[] = [
  { name: "Rent", budgetedCents: 145000, spentCents: 145000 },
  { name: "Groceries", budgetedCents: 48000, spentCents: 51250 },
  { name: "Transit", budgetedCents: 9000, spentCents: 4400 },
];

export default function App() {
  const [envelopes] = useState(STARTING);

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-3xl font-semibold text-ledger">Envelope</h1>
      <BudgetTable envelopes={envelopes} />
    </main>
  );
}
