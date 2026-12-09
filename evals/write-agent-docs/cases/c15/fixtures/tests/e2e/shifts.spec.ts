import { expect, test } from "@playwright/test";

test("rejects an overlapping shift", async ({ request }) => {
  const body = { staffId: "s1", start: "2026-12-01T09:00:00Z", end: "2026-12-01T17:00:00Z" };
  expect((await request.post("/api/shifts", { data: body })).status()).toBe(201);
  expect((await request.post("/api/shifts", { data: body })).status()).toBe(409);
});
