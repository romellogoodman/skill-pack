import { describe, expect, it } from "vitest";
import { roundMinor } from "../src/round";

describe("roundMinor", () => {
  it("defaults to half-to-even", () => {
    expect(roundMinor(2.5)).toBe(2);
    expect(roundMinor(3.5)).toBe(4);
  });
  it("supports half-up", () => {
    expect(roundMinor(2.5, "half-up")).toBe(3);
  });
  it("supports down", () => {
    expect(roundMinor(2.9, "down")).toBe(2);
  });
});
