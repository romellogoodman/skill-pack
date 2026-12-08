import express from "express";

import type { Db } from "./db/index.js";
import { itemsRouter } from "./routes/items.js";

export const API_VERSION = "3";

export function createApp(db: Db) {
  const app = express();
  app.use(express.json());
  app.use((_req, res, next) => {
    res.setHeader("X-Api-Version", API_VERSION);
    next();
  });
  app.use("/items", itemsRouter(db));
  return app;
}
