import { test } from "node:test";
import assert from "node:assert/strict";
import { buildPatch, formatPounds, LOW_BALANCE_THRESHOLD_PENCE } from "../lib/prefs.js";

test("patch uses the API's keys", () => {
  const patch = buildPatch({ txn: true, lowBalance: false, statement: true, frozen: false });
  assert.deepEqual(patch, {
    push_txn_settled: true,
    push_low_balance: false,
    email_statement_ready: true,
    card_frozen: false,
  });
});

test("patch coerces missing values to false", () => {
  assert.equal(buildPatch({}).card_frozen, false);
});

test("threshold formats as whole pounds", () => {
  assert.equal(formatPounds(LOW_BALANCE_THRESHOLD_PENCE), "£50");
});
