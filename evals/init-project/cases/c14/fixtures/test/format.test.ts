import { describe, expect, it } from "vitest";
import { format } from "../src/format";

describe("format", () => {
  it("uses the currency exponent", () => {
    expect(format({ amount: 1500, currency: "JPY" }, "en-US")).toBe("¥1,500");
    expect(format({ amount: 1234, currency: "USD" }, "en-US")).toBe("$12.34");
  });
});
