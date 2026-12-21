import type { components } from './generated/api-types';

export type Note = components['schemas']['Note'];
export type Site = components['schemas']['Site'];

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`/api${path}`, { signal });
  if (!response.ok) throw new Error(`GET ${path} failed: ${response.status}`);
  return response.json() as Promise<T>;
}

export function listNotes(signal?: AbortSignal) {
  return get<{ notes: Note[] }>('/notes', signal);
}

export function getNote(id: string, signal?: AbortSignal) {
  return get<Note>(`/notes/${id}`, signal);
}

export function getSite(id: string, signal?: AbortSignal) {
  return get<Site>(`/sites/${id}`, signal);
}
