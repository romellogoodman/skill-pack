import request from "supertest";
import { beforeEach, expect, test } from "vitest";

import { createApp } from "../src/app.js";
import { openDb } from "../src/db/index.js";

let app: ReturnType<typeof createApp>;

beforeEach(() => {
  const db = openDb(":memory:");
  db.prepare("INSERT INTO items (name, unit, quantity) VALUES ('Rice', 'g', 1000)").run();
  app = createApp(db);
});

test("adjusting stock returns the new quantity", async () => {
  const res = await request(app).post("/items/1/adjust").send({ delta: -250 });
  expect(res.status).toBe(200);
  expect(res.body.quantity).toBe(750);
});

test("stock cannot go negative", async () => {
  const res = await request(app).post("/items/1/adjust").send({ delta: -5000 });
  expect(res.status).toBe(409);
});
