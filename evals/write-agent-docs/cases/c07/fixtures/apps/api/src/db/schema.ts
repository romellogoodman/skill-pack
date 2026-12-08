import { doublePrecision, integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const notes = pgTable("notes", {
  id: uuid("id").primaryKey(),
  surveyId: uuid("survey_id").notNull(),
  species: text("species").notNull(),
  count: integer("count").notNull(),
  lat: doublePrecision("lat").notNull(),
  lon: doublePrecision("lon").notNull(),
  accuracyM: doublePrecision("accuracy_m"),
  body: text("body").notNull().default(""),
  recordedAt: timestamp("recorded_at", { withTimezone: true }).notNull(),
  revision: integer("revision").notNull(),
});
