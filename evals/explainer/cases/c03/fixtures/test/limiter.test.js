import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { TokenBucketLimiter } from "../src/limiter.js";

const config = JSON.parse(readFileSync(new URL("../config/limits.json", import.meta.url), "utf8"));

test("a new key can spend its whole bucket at once", () => {
  const limiter = new TokenBucketLimiter(config);
  for (let i = 0; i < config.plans.free.capacity; i++) {
    assert.equal(limiter.take("k", "free", 1, 0).allowed, true);
  }
  assert.equal(limiter.take("k", "free", 1, 0).allowed, false);
});

test("a rejected request spends nothing and says how long to wait", () => {
  const limiter = new TokenBucketLimiter(config);
  limiter.take("k", "free", 10, 0);
  limiter.take("k", "free", 10, 0);
  const third = limiter.take("k", "free", 10, 0);
  assert.equal(third.allowed, false);
  assert.equal(third.retryAfterSeconds, 2);
  assert.equal(limiter.take("k", "free", 10, 2000).allowed, true);
});

test("tokens never pile up past capacity", () => {
  const limiter = new TokenBucketLimiter(config);
  limiter.take("k", "pro", 1, 0);
  const later = limiter.take("k", "pro", 1, 3_600_000);
  assert.equal(later.remaining, config.plans.pro.capacity - 1);
});
