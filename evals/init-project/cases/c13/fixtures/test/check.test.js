import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { checkDir } from "../src/check.js";
import { slugify } from "../src/slug.js";

const docs = fileURLToPath(new URL("./fixtures/docs", import.meta.url));

test("slugify matches GitHub", () => {
  assert.equal(slugify("Install it"), "install-it");
  assert.equal(slugify("What's new?"), "whats-new");
});

test("finds missing files and anchors", async () => {
  const targets = (await checkDir(docs)).map((b) => b.target).sort();
  assert.deepEqual(targets, ["nope.md", "setup.md#uninstall", "usage.md"]);
});
