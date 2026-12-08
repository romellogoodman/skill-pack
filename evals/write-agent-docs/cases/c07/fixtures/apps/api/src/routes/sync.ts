import { SyncRequestSchema, pickWinner, type SyncResponse } from "@fieldnotes/shared";
import { eq } from "drizzle-orm";
import type { FastifyInstance } from "fastify";
import { db } from "../db/client.js";
import { notes } from "../db/schema.js";
import { toNote } from "./notes.js";

export async function syncRoutes(app: FastifyInstance) {
  app.post("/", async (req, reply) => {
    const parsed = SyncRequestSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: parsed.error.flatten() });

    const result: SyncResponse = { accepted: [], stale: [] };
    for (const incoming of parsed.data.notes) {
      const [existing] = await db.select().from(notes).where(eq(notes.id, incoming.id));
      const winner = pickWinner(existing ? toNote(existing) : undefined, incoming);
      if (winner !== incoming) {
        result.stale.push(incoming.id);
        continue;
      }
      const row = {
        id: incoming.id,
        surveyId: incoming.surveyId,
        species: incoming.species,
        count: incoming.count,
        lat: incoming.position.lat,
        lon: incoming.position.lon,
        accuracyM: incoming.position.accuracyM ?? null,
        body: incoming.body,
        recordedAt: new Date(incoming.recordedAt),
        revision: incoming.revision,
      };
      await db.insert(notes).values(row).onConflictDoUpdate({ target: notes.id, set: row });
      result.accepted.push(incoming.id);
    }
    return result;
  });
}
