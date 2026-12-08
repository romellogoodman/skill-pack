import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { checkLinks } from "../src/check.js";

describe("checkLinks", () => {
  it("reports a missing file and a missing heading", async () => {
    const dir = await mkdtemp(join(tmpdir(), "mdlc-"));
    await writeFile(join(dir, "b.md"), "# Real Heading\n");
    const file = join(dir, "a.md");
    const results = await checkLinks(
      file,
      [
        { url: "b.md#real-heading", line: 1, kind: "relative" },
        { url: "b.md#nope", line: 2, kind: "relative" },
        { url: "gone.md", line: 3, kind: "relative" },
      ],
      { external: false },
    );
    expect(results.map((r) => r.ok)).toEqual([true, false, false]);
  });

  it("uses the injected fetch for external links", async () => {
    const fetchImpl = (async () => new Response(null, { status: 404 })) as typeof fetch;
    const [r] = await checkLinks("x.md", [{ url: "https://example.com/x", line: 1, kind: "external" }], {
      external: true,
      fetchImpl,
    });
    expect(r.reason).toBe("HTTP 404");
  });
});
