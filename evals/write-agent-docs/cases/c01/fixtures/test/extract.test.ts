import { describe, expect, it } from "vitest";
import { extractLinks, slugify } from "../src/extract.js";

describe("extractLinks", () => {
  it("classifies relative, external and anchor links", () => {
    const md = "[a](./a.md) [b](https://example.com) [c](#top)";
    expect(extractLinks(md).map((l) => l.kind)).toEqual(["relative", "external", "anchor"]);
  });

  it("skips mailto links", () => {
    expect(extractLinks("[mail](mailto:x@example.com)")).toEqual([]);
  });
});

describe("slugify", () => {
  it("matches GitHub heading slugs", () => {
    expect(slugify("Getting Started: Setup!")).toBe("getting-started-setup");
  });
});
