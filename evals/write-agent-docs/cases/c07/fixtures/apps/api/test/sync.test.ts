import { expect, it } from "vitest";
import { SyncRequestSchema } from "@fieldnotes/shared";

it("rejects a sync batch over 500 notes", () => {
  const notes = Array.from({ length: 501 }, () => ({}));
  expect(SyncRequestSchema.safeParse({ deviceId: "tab-7", notes }).success).toBe(false);
});
