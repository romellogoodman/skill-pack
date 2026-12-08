import { Router } from "express";
import { db } from "../lib/db.js";

export const swapsRouter = Router();

swapsRouter.post("/:shiftId/open", async (req, res) => {
  const id = Number(req.params.shiftId);
  const shift = await db.shift.update({ where: { id }, data: { swapOpen: true } });
  res.json({ id: shift.id, swapOpen: shift.swapOpen });
});
