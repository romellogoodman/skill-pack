import { z } from "zod";
import { NoteSchema, type Note } from "./note.js";

export const SyncRequestSchema = z.object({
  deviceId: z.string().min(1),
  notes: z.array(NoteSchema).max(500),
});
export type SyncRequest = z.infer<typeof SyncRequestSchema>;

export interface SyncResponse {
  accepted: string[];
  /** Notes the server already holds at an equal or higher revision. */
  stale: string[];
}

/** Last-writer-wins by revision; ties keep the copy already on the server. */
export function pickWinner(server: Note | undefined, incoming: Note): Note {
  if (!server) return incoming;
  return incoming.revision > server.revision ? incoming : server;
}
