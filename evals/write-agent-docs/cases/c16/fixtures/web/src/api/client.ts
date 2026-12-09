import type { Monitor } from "./types";

const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

export async function listMonitors(): Promise<Monitor[]> {
  const res = await fetch(`${BASE}/api/monitors`);
  if (!res.ok) throw new Error(`GET /api/monitors failed: ${res.status}`);
  return res.json();
}
