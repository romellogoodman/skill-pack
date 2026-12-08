import { Router } from "express";
import { z } from "zod";
import { db } from "../lib/db.js";
import { toClinicTime } from "../lib/time.js";

export const shiftsRouter = Router();

const query = z.object({ staffId: z.coerce.number().int(), tz: z.string().default("UTC") });

shiftsRouter.get("/", async (req, res) => {
  const parsed = query.safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const shifts = await db.shift.findMany({
    where: { staffId: parsed.data.staffId },
    orderBy: { startsAt: "asc" },
  });
  res.json(
    shifts.map((s) => ({
      id: s.id,
      startsAt: toClinicTime(s.startsAt, parsed.data.tz),
      endsAt: toClinicTime(s.endsAt, parsed.data.tz),
      swapOpen: s.swapOpen,
    })),
  );
});
