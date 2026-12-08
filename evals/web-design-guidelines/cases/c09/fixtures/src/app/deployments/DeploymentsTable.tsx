"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Deployment, DeploymentStatus } from "./types";

type SortKey = "createdAt" | "durationMs" | "project";

const STATUS_OPTIONS: Array<DeploymentStatus | "all"> = ["all", "ready", "building", "error", "canceled"];

const STATUS_COLOR: Record<DeploymentStatus, string> = {
  ready: "bg-green-500",
  building: "bg-amber-500",
  error: "bg-red-500",
  canceled: "bg-gray-400",
};

function formatCreated(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatDuration(ms: number) {
  const seconds = Math.round(ms / 1000);
  return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}

type DeploymentsTableProps = {
  teamSlug: string;
};

export function DeploymentsTable({ teamSlug }: DeploymentsTableProps) {
  const router = useRouter();
  const toolbarRef = useRef<HTMLDivElement>(null);

  const [deployments, setDeployments] = useState<Deployment[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<DeploymentStatus | "all">("all");
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");

  async function load() {
    setLoading(true);
    // The endpoint returns the team's full history in one response (several thousand rows for older teams).
    const res = await fetch(`/api/teams/${teamSlug}/deployments?limit=all`);
    setDeployments(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teamSlug]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return deployments
      .filter((d) => status === "all" || d.status === status)
      .filter((d) => !needle || d.project.toLowerCase().includes(needle) || d.branch.toLowerCase().includes(needle))
      .sort((a, b) => {
        if (sortKey === "project") return a.project.localeCompare(b.project);
        if (sortKey === "durationMs") return b.durationMs - a.durationMs;
        return b.createdAt.localeCompare(a.createdAt);
      });
  }, [deployments, query, status, sortKey]);

  async function remove(id: string) {
    await fetch(`/api/deployments/${id}`, { method: "DELETE" });
    setDeployments((prev) => prev.filter((d) => d.id !== id));
  }

  // Keep the table header stuck right below the toolbar.
  const toolbarHeight = toolbarRef.current ? toolbarRef.current.getBoundingClientRect().height : 0;

  if (loading) {
    return <p className="p-6 text-sm text-gray-500">Loading deployments...</p>;
  }

  return (
    <div className="flex flex-col">
      <div ref={toolbarRef} className="sticky top-0 z-10 flex items-center gap-3 border-b bg-white p-3">
        <label htmlFor="deployment-search" className="sr-only">
          Search Deployments
        </label>
        <input
          id="deployment-search"
          name="deployment-search"
          type="search"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by project or branch…"
          className="w-64 rounded border px-3 py-1.5 text-sm focus-visible:ring-2 focus-visible:ring-blue-500"
        />

        <label htmlFor="deployment-status" className="sr-only">
          Filter by Status
        </label>
        <select
          id="deployment-status"
          name="deployment-status"
          value={status}
          onChange={(e) => setStatus(e.target.value as DeploymentStatus | "all")}
          className="rounded border bg-white px-2 py-1.5 text-sm text-gray-900 focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={load}
          aria-label="Refresh Deployments"
          className="ml-auto rounded border p-1.5 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4v6h6M20 20v-6h-6M5 14a7 7 0 0 0 12 3M19 10A7 7 0 0 0 7 7" />
          </svg>
        </button>
      </div>

      <table className="w-full text-left text-sm">
        <thead className="sticky bg-gray-50" style={{ top: toolbarHeight }}>
          <tr>
            <th className="px-3 py-2">
              <button type="button" onClick={() => setSortKey("project")} className="hover:underline focus-visible:ring-2">
                Project
              </button>
            </th>
            <th className="px-3 py-2">Commit</th>
            <th className="px-3 py-2">Status</th>
            <th className="px-3 py-2 text-right">
              <button type="button" onClick={() => setSortKey("durationMs")} className="hover:underline focus-visible:ring-2">
                Duration
              </button>
            </th>
            <th className="px-3 py-2 text-right">
              <button type="button" onClick={() => setSortKey("createdAt")} className="hover:underline focus-visible:ring-2">
                Created
              </button>
            </th>
            <th className="px-3 py-2">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {visible.map((d) => (
            <tr
              key={d.id}
              onClick={() => router.push(`/${teamSlug}/deployments/${d.id}`)}
              className="cursor-pointer border-b hover:bg-gray-50"
            >
              <td className="px-3 py-2 font-medium">{d.project}</td>
              <td className="px-3 py-2">
                <div className="flex items-center gap-2">
                  <code className="rounded bg-gray-100 px-1 text-xs">{d.branch}</code>
                  <span>{d.commitMessage}</span>
                </div>
              </td>
              <td className="px-3 py-2">
                <span className={`mr-2 inline-block size-2 rounded-full ${STATUS_COLOR[d.status]}`} aria-hidden="true" />
                {d.status}
              </td>
              <td className="px-3 py-2 text-right">{formatDuration(d.durationMs)}</td>
              <td className="px-3 py-2 text-right">{formatCreated(d.createdAt)}</td>
              <td className="px-3 py-2 text-right">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    remove(d.id);
                  }}
                  className="rounded px-2 py-1 text-red-700 hover:bg-red-50 focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
