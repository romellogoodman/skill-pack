import test from "node:test";
import assert from "node:assert/strict";
import { delayFor, withRetry } from "../src/retry.js";

test("delay ceiling doubles and is capped at 30s", () => {
  assert.equal(delayFor(0, () => 0.999999), 199);
  assert.equal(delayFor(3, () => 0.999999), 1599);
  assert.equal(delayFor(20, () => 0.999999), 29999);
});

test("does not retry a 404", async () => {
  let calls = 0;
  await assert.rejects(withRetry(() => { calls++; throw Object.assign(new Error("nope"), { status: 404 }); }));
  assert.equal(calls, 1);
});
