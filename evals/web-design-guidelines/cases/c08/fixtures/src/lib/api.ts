import type { Invoice } from "../types";

export class ApiError extends Error {
  constructor(public status: number) {
    super(String(status));
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    ...init,
    headers: { "content-type": "application/json", ...init?.headers },
  });
  if (!res.ok) throw new ApiError(res.status);
  return (await res.json()) as T;
}

export function listInvoices(): Promise<Invoice[]> {
  return request<Invoice[]>("/invoices");
}

export function deleteInvoice(id: string): Promise<void> {
  return request<void>(`/invoices/${id}`, { method: "DELETE" });
}
