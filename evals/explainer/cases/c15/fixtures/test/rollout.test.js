import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluate, bucketFor } from "../src/rollout.js";

const base = { key: "t", enabled: true, rolloutPercent: 50 };
const users = Array.from({ length: 2000 }, (_, i) => ({ id: `u_${i}`, plan: "team" }));

test("same user, same flag, same answer", () => {
  for (let i = 0; i < 5; i++) assert.equal(bucketFor("t", "u_1"), bucketFor("t", "u_1"));
});

test("raising the percentage never removes anyone", () => {
  const at10 = users.filter((u) => evaluate({ ...base, rolloutPercent: 10 }, u).on);
  for (const u of at10) assert.ok(evaluate({ ...base, rolloutPercent: 20 }, u).on);
});

test("roughly the right share of users", () => {
  const on = users.filter((u) => evaluate({ ...base, rolloutPercent: 25 }, u).on).length;
  assert.ok(on > 400 && on < 600, `got ${on}`);
});

test("different flags pick different users", () => {
  const a = users.filter((u) => evaluate({ ...base, key: "a", rolloutPercent: 10 }, u).on).map((u) => u.id);
  const b = new Set(users.filter((u) => evaluate({ ...base, key: "b", rolloutPercent: 10 }, u).on).map((u) => u.id));
  const overlap = a.filter((id) => b.has(id)).length;
  assert.ok(overlap < a.length / 2, `overlap ${overlap} of ${a.length}`);
});

test("rule order", () => {
  const u = { id: "u_1", plan: "free" };
  assert.equal(evaluate({ ...base, enabled: false, allow: ["u_1"] }, u).on, false);
  assert.equal(evaluate({ ...base, allow: ["u_1"], deny: ["u_1"] }, u).on, false);
  assert.equal(evaluate({ ...base, rolloutPercent: 0, plans: ["team"], allow: ["u_1"] }, u).on, true);
  assert.equal(evaluate({ ...base, rolloutPercent: 100, plans: ["team"] }, u).on, false);
});
