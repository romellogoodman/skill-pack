export type UsageRow = {
  id: string;
  date: string; // ISO date, e.g. "2026-11-30"
  project: string;
  requests: number;
  costUsd: number;
};

export type Widget = { id: string; title: string };

// Returns one row per project per day for the selected period.
// Enterprise accounts have ~150 projects, so a 30-day period is ~4,500 rows.
export async function getUsage(period: "7d" | "30d" | "90d"): Promise<UsageRow[]> {
  const res = await fetch(`${process.env.API_URL}/v1/usage?period=${period}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`usage request failed: ${res.status}`);
  return res.json();
}
