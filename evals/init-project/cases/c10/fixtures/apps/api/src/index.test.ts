import { expect, test } from "vitest";

import { app } from "./index";

function fakeKv() {
  const data = new Map<string, string>();
  return {
    list: async () => ({ keys: [...data.keys()].map((name) => ({ name })) }),
    get: async (key: string) => JSON.parse(data.get(key) ?? "null"),
    put: async (key: string, value: string) => void data.set(key, value),
  };
}

test("a posted note comes back in the list", async () => {
  const env = { NOTES: fakeKv() };
  const created = await app.request(
    "/notes",
    { method: "POST", body: JSON.stringify({ site: "Ridge 4", body: "Two nests." }) },
    env
  );
  expect(created.status).toBe(201);

  const listed = await app.request("/notes", {}, env);
  expect(await listed.json()).toHaveLength(1);
});

test("a note without a body is rejected", async () => {
  const res = await app.request(
    "/notes",
    { method: "POST", body: JSON.stringify({ site: "Ridge 4" }) },
    { NOTES: fakeKv() }
  );
  expect(res.status).toBe(400);
});
