import { Router } from "express";
import { z } from "zod";

import type { Db } from "../db/index.js";
import type { Item } from "../generated/api.js";

const Adjust = z.object({ delta: z.number().int() });

export function itemsRouter(db: Db) {
  const router = Router();

  router.get("/", (_req, res) => {
    res.json(db.prepare("SELECT * FROM items ORDER BY name").all() as Item[]);
  });

  router.post("/:id/adjust", (req, res) => {
    const parsed = Adjust.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "delta must be an integer" });

    const item = db.prepare("SELECT * FROM items WHERE id = ?").get(req.params.id) as Item | undefined;
    if (!item) return res.status(404).json({ error: "no such item" });

    const quantity = item.quantity + parsed.data.delta;
    if (quantity < 0) return res.status(409).json({ error: "not enough stock" });

    db.prepare("UPDATE items SET quantity = ? WHERE id = ?").run(quantity, item.id);
    res.json({ ...item, quantity });
  });

  return router;
}
