// Outbound sync queue.
//
// Every local change becomes an op and waits here until the server has it.
// Ops leave in the order they were made, in batches. A batch that fails is
// retried as a whole, with a growing pause between tries. An op that keeps
// failing is parked in the dead-letter list rather than thrown away, so the
// crew lead can look at it.

export const BATCH_SIZE = 25;
export const BASE_DELAY_MS = 2_000;
export const MAX_DELAY_MS = 60_000;
export const MAX_ATTEMPTS = 8;

export function backoffDelay(attempts) {
  // attempts = how many times this batch has failed so far (1, 2, 3 …)
  return Math.min(BASE_DELAY_MS * 2 ** (attempts - 1), MAX_DELAY_MS);
}

export class SyncQueue {
  constructor({ send, isOnline = () => navigator.onLine, setTimer = setTimeout }) {
    this.send = send;
    this.isOnline = isOnline;
    this.setTimer = setTimer;
    this.pending = [];
    this.deadLetter = [];
    this.flushing = false;
    this.listeners = new Set();
    this.serverCopyHandlers = new Set();
  }

  start() {
    if (typeof window !== "undefined") {
      window.addEventListener("online", () => this.flush());
      window.addEventListener("offline", () => this.notify());
    }
    this.flush();
  }

  enqueue(op) {
    // Typing produces an update per keystroke. If an update for the same note
    // is already waiting, replace it in place: only the latest version of a
    // note is ever sent, and it keeps the earlier op's place in line.
    if (op.type === "update") {
      const waiting = this.pending.find((p) => p.type === "update" && p.noteId === op.noteId && !p.inFlight);
      if (waiting) {
        waiting.note = op.note;
        this.notify();
        return;
      }
    }
    this.pending.push({ ...op, attempts: 0, inFlight: false });
    this.notify();
    this.flush();
  }

  async flush() {
    if (this.flushing || !this.isOnline() || this.pending.length === 0) return;
    this.flushing = true;

    const batch = this.pending.slice(0, BATCH_SIZE);
    batch.forEach((op) => (op.inFlight = true));

    try {
      const results = await this.send(batch.map(({ type, noteId, note }) => ({ type, noteId, note })));
      results.forEach((result, i) => {
        if (!result.ok && result.conflict) {
          // The server has a newer copy. Ours loses: drop the op and show theirs.
          this.serverCopyHandlers.forEach((fn) => fn(result.serverNote));
        }
      });
      this.pending = this.pending.filter((op) => !batch.includes(op));
      this.flushing = false;
      this.notify();
      this.flush(); // next batch, if any
    } catch {
      // Network error or 5xx: nothing was applied. Keep the batch at the front.
      batch.forEach((op) => {
        op.inFlight = false;
        op.attempts += 1;
      });
      const exhausted = batch.filter((op) => op.attempts >= MAX_ATTEMPTS);
      if (exhausted.length > 0) {
        this.deadLetter.push(...exhausted);
        this.pending = this.pending.filter((op) => !exhausted.includes(op));
      }
      const attempts = Math.max(...batch.map((op) => op.attempts));
      this.flushing = false;
      this.notify();
      this.setTimer(() => this.flush(), backoffDelay(attempts));
    }
  }

  status() {
    return { online: this.isOnline(), pending: this.pending.length, deadLetter: this.deadLetter.length };
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  onServerCopy(fn) {
    this.serverCopyHandlers.add(fn);
  }

  notify() {
    const s = this.status();
    this.listeners.forEach((fn) => fn(s));
  }
}
