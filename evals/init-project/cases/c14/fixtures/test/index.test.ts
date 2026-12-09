import { describe, expect, it } from "vitest";
import { add, allocate, multiply } from "../src/index";

describe("money", () => {
  it("adds same-currency amounts", () => {
    expect(add({ amount: 1999, currency: "EUR" }, { amount: 1, currency: "EUR" }).amount).toBe(2000);
  });
  it("refuses to add different currencies", () => {
    expect(() => add({ amount: 1, currency: "EUR" }, { amount: 1, currency: "USD" })).toThrow();
  });
  it("allocates without losing a cent", () => {
    const parts = allocate({ amount: 1000, currency: "USD" }, 3);
    expect(parts.map((p) => p.amount)).toEqual([334, 333, 333]);
  });
  it("multiplies with banker's rounding", () => {
    expect(multiply({ amount: 5, currency: "USD" }, 0.5).amount).toBe(2);
  });
});
