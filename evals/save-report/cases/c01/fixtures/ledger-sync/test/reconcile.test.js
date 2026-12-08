import test from "node:test";
import assert from "node:assert/strict";
import { reconcile } from "../src/reconcile.js";

test("matches settled entries", () => {
  const ledger = [{ ref: "a1", postedAt: new Date(Date.now() - 86400000).toISOString() }];
  const out = reconcile(ledger, [{ ref: "a1" }]);
  assert.deepEqual(out, [{ ref: "a1", matched: true }]);
});
