import { expect, it } from "vitest";
import { toClinicTime } from "../src/lib/time.js";

it("converts UTC to the clinic's zone", () => {
  const utc = new Date("2026-03-01T14:30:00Z");
  expect(toClinicTime(utc, "America/Chicago")).toBe("2026-03-01 08:30");
});
