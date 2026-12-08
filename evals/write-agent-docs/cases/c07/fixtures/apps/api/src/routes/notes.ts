import type { Note } from "@fieldnotes/shared";
import { eq } from "drizzle-orm";
import type { FastifyInstance } from "fastify";
import { db } from "../db/client.js";
import { notes } from "../db/schema.js";

export function toNote(row: typeof notes.$inferSelect): Note {
  return {
    id: row.id,
    surveyId: row.surveyId,
    species: row.species,
    count: row.count,
    position: { lat: row.lat, lon: row.lon, accuracyM: row.accuracyM ?? undefined },
    body: row.body,
    recordedAt: row.recordedAt.toISOString(),
    revision: row.revision,
  };
}

export async function notesRoutes(app: FastifyInstance) {
  app.get<{ Querystring: { surveyId: string } }>("/", async (req) => {
    const rows = await db.select().from(notes).where(eq(notes.surveyId, req.query.surveyId));
    return rows.map(toNote);
  });
}
