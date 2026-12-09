import { afterEach, expect, it, vi } from "vitest";
import { listMonitors } from "./client";

afterEach(() => vi.restoreAllMocks());

it("throws on a non-2xx response", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("nope", { status: 500 })));
  await expect(listMonitors()).rejects.toThrow("500");
});
