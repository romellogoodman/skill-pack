import { describe, expect, it } from "vitest";
import { overlaps } from "./schedule.js";

const at = (h: number) => `2026-12-01T${String(h).padStart(2, "0")}:00:00Z`;

describe("overlaps", () => {
  it("treats back-to-back shifts as not overlapping", () => {
    expect(overlaps({ start: at(9), end: at(17) }, { start: at(17), end: at(22) })).toBe(false);
  });
  it("detects a partial overlap", () => {
    expect(overlaps({ start: at(9), end: at(17) }, { start: at(16), end: at(20) })).toBe(true);
  });
});
