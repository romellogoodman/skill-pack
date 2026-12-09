import { describe, expect, it } from "vitest";
import { loadEntries, saveEntries } from "./storage.js";

function memoryStore(init = {}) {
  const data = { ...init };
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
  };
}

describe("storage", () => {
  it("round-trips entries", () => {
    const s = memoryStore();
    saveEntries([{ date: "2026-11-02", score: 4, note: "walk" }], s);
    expect(loadEntries(s)).toEqual([{ date: "2026-11-02", score: 4, note: "walk" }]);
  });

  it("upgrades v1 data", () => {
    const s = memoryStore({ "moodlog:v1": JSON.stringify([{ date: "2026-01-05", mood: "low" }]) });
    expect(loadEntries(s)).toEqual([{ date: "2026-01-05", score: 2, note: "" }]);
  });
});
