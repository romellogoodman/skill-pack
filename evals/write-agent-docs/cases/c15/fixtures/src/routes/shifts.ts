import { Hono } from "hono";
import { z } from "zod";
import { overlaps, type Shift } from "../lib/schedule.js";

const store: Shift[] = [];

const ShiftInput = z.object({
  staffId: z.string().min(1),
  start: z.iso.datetime(),
  end: z.iso.datetime(),
});

export const shifts = new Hono()
  .get("/", (c) => c.json(store))
  .post("/", async (c) => {
    const parsed = ShiftInput.safeParse(await c.req.json());
    if (!parsed.success) return c.json({ error: parsed.error.issues }, 400);
    const shift: Shift = { id: crypto.randomUUID(), ...parsed.data };
    if (store.some((s) => s.staffId === shift.staffId && overlaps(s, shift))) {
      return c.json({ error: "shift overlaps an existing shift for this person" }, 409);
    }
    store.push(shift);
    return c.json(shift, 201);
  });
