import { getUsage } from "../../lib/usage";
import { LastUpdated } from "../../components/LastUpdated";
import { StatCard } from "../../components/StatCard";
import { UsageTable } from "../../components/UsageTable";
import { WidgetBoard } from "../../components/WidgetBoard";

export default async function UsagePage() {
  const rows = await getUsage("30d");
  const totalRequests = rows.reduce((sum, r) => sum + r.requests, 0);
  const totalCost = rows.reduce((sum, r) => sum + r.costUsd, 0);

  return (
    <main className="mx-auto max-w-6xl px-6 pb-24 pt-8">
      <div className="flex items-baseline justify-between">
        <h1 className="text-2xl font-semibold">Usage</h1>
        <LastUpdated at={Date.now()} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StatCard label="Requests" value={totalRequests} />
        <StatCard label="Spend" value={totalCost} currency="USD" />
      </div>

      <WidgetBoard
        initial={[
          { id: "latency", title: "Latency" },
          { id: "errors", title: "Error Rate" },
          { id: "regions", title: "Top Regions" },
        ]}
      />

      <UsageTable rows={rows} />
    </main>
  );
}
