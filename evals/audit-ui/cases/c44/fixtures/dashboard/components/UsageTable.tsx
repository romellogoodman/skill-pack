"use client";

import { useState } from "react";
import type { UsageRow } from "../lib/usage";

type SortKey = "date" | "requests" | "costUsd";

export function UsageTable({ rows }: { rows: UsageRow[] }) {
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [project, setProject] = useState("all");

  const projects = Array.from(new Set(rows.map((r) => r.project))).sort();
  const visible = rows
    .filter((r) => project === "all" || r.project === project)
    .sort((a, b) => (sortKey === "date" ? b.date.localeCompare(a.date) : b[sortKey] - a[sortKey]));

  return (
    <section className="mt-10">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Daily Breakdown</h2>
        <label className="flex items-center gap-2 text-sm">
          Project
          <select value={project} onChange={(e) => setProject(e.target.value)}>
            <option value="all">All projects</option>
            {projects.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
      </div>

      <table className="mt-4 w-full text-sm">
        <thead>
          <tr className="text-left text-[var(--muted)]">
            <th>
              <button onClick={() => setSortKey("date")}>Date</button>
            </th>
            <th>Project</th>
            <th className="text-right">
              <button onClick={() => setSortKey("requests")}>Requests</button>
            </th>
            <th className="text-right">
              <button onClick={() => setSortKey("costUsd")}>Cost</button>
            </th>
          </tr>
        </thead>
        <tbody>
          {visible.map((r) => (
            <tr key={r.id} className="border-t border-[var(--border)]">
              <td>{r.date.split("-").reverse().join("/")}</td>
              <td className="max-w-[16rem] truncate">{r.project}</td>
              <td className="text-right">{r.requests}</td>
              <td className="text-right">${r.costUsd.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
