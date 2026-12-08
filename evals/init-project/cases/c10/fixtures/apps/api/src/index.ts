import { Hono } from "hono";

type Bindings = { NOTES: KVNamespace };
type Note = { id: string; site: string; body: string; writtenAt: string };

export const app = new Hono<{ Bindings: Bindings }>();

app.get("/notes", async (c) => {
  const list = await c.env.NOTES.list({ prefix: "note:" });
  const notes = await Promise.all(list.keys.map((key) => c.env.NOTES.get<Note>(key.name, "json")));
  return c.json(notes.filter(Boolean));
});

app.post("/notes", async (c) => {
  const input = await c.req.json<{ site?: string; body?: string }>();
  if (!input.site || !input.body) return c.json({ error: "site and body are required" }, 400);

  const note: Note = {
    id: crypto.randomUUID(),
    site: input.site,
    body: input.body,
    writtenAt: new Date().toISOString(),
  };
  await c.env.NOTES.put(`note:${note.id}`, JSON.stringify(note));
  return c.json(note, 201);
});

export default app;
