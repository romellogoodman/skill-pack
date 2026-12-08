import test from "node:test";
import assert from "node:assert/strict";
import { SyncQueue, backoffDelay, BATCH_SIZE, MAX_ATTEMPTS } from "./queue.js";

test("backoff doubles from 2s and stops at 60s", () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7].map(backoffDelay), [2000, 4000, 8000, 16000, 32000, 60000, 60000]);
});

test("edits to one note while offline collapse into one op", () => {
  const q = new SyncQueue({ send: async () => [], isOnline: () => false });
  q.enqueue({ type: "create", noteId: "a", note: { id: "a", body: "" } });
  for (const body of ["h", "he", "hel"]) q.enqueue({ type: "update", noteId: "a", note: { id: "a", body } });
  assert.equal(q.pending.length, 2);
  assert.equal(q.pending[1].note.body, "hel");
});

test("sends at most one batch at a time", async () => {
  const sent = [];
  const q = new SyncQueue({ send: async (ops) => (sent.push(ops.length), ops.map(() => ({ ok: true }))), isOnline: () => false });
  for (let i = 0; i < 30; i++) q.enqueue({ type: "create", noteId: String(i), note: { id: String(i) } });
  q.isOnline = () => true;
  await q.flush();
  await new Promise((r) => setImmediate(r));
  assert.deepEqual(sent, [BATCH_SIZE, 5]);
});

test("an op that keeps failing is parked, not dropped", async () => {
  const timers = [];
  const q = new SyncQueue({ send: async () => { throw new Error("offline"); }, isOnline: () => true, setTimer: (fn) => timers.push(fn) });
  q.enqueue({ type: "delete", noteId: "a" });
  await new Promise((r) => setImmediate(r));
  while (timers.length) { await timers.shift()(); await new Promise((r) => setImmediate(r)); }
  assert.equal(q.deadLetter.length, 1);
  assert.equal(q.deadLetter[0].attempts, MAX_ATTEMPTS);
  assert.equal(q.pending.length, 0);
});
