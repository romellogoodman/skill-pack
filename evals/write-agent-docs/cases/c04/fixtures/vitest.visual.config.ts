import { defineConfig } from "vitest/config";

// Renders every template and compares page text against golden files.
// Slow (about a minute), so it is not part of `test`.
export default defineConfig({
  test: {
    include: ["test/visual/**/*.test.ts"],
    testTimeout: 60_000,
  },
});
