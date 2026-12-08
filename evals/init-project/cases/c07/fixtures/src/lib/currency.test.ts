import { expect, test } from "vitest";

import { formatCents } from "./currency";

test("formats whole and fractional dollars", () => {
  expect(formatCents(145000)).toBe("$1,450.00");
  expect(formatCents(-3250)).toBe("-$32.50");
});
