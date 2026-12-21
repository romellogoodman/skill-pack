import { test } from "node:test";
import assert from "node:assert/strict";
import { buildImportPayload, countScanned } from "../lib/people.js";

test("payload sorts ids and marks relation known", () => {
  const payload = buildImportPayload(new Set(["p3", "p1"]), true);
  assert.deepEqual(payload, { photoIds: ["p1", "p3"], relation: "known" });
});

test("payload marks relation unknown when the box is unticked", () => {
  const payload = buildImportPayload(["p2"], false);
  assert.equal(payload.relation, "unknown");
});

test("countScanned counts processed photos", () => {
  const photos = [{ processed: true }, { processed: false }, { processed: true }];
  assert.equal(countScanned(photos), 2);
});
