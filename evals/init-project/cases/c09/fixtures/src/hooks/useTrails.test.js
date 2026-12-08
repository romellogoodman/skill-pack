import { expect, test } from "vitest";

import { formatDistance } from "./useTrails.js";

test("short distances keep one decimal, long ones are rounded", () => {
  expect(formatDistance(4.26)).toBe("4.3 km");
  expect(formatDistance(18.6)).toBe("19 km");
});
