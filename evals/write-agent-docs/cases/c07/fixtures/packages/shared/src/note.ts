import { z } from "zod";

/**
 * The single definition of a note. The API validates requests with it and the
 * web app derives its form and table types from it. Do not redeclare these
 * shapes in an app; change them here.
 */
export const NoteSchema = z.object({
  id: z.string().uuid(),
  surveyId: z.string().uuid(),
  species: z.string().min(1),
  count: z.number().int().nonnegative(),
  position: z.object({
    lat: z.number().min(-90).max(90),
    lon: z.number().min(-180).max(180),
    accuracyM: z.number().positive().optional(),
  }),
  body: z.string().default(""),
  recordedAt: z.string().datetime(),
  /** Bumped by the device on every local edit; the server keeps the highest. */
  revision: z.number().int().nonnegative(),
});

export type Note = z.infer<typeof NoteSchema>;
