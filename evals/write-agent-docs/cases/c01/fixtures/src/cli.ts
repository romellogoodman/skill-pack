#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { checkLinks } from "./check.js";
import { extractLinks } from "./extract.js";
import { formatJson, formatText } from "./report.js";
import { walkMarkdown } from "./walk.js";

async function main(): Promise<number> {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      external: { type: "boolean", default: false },
      ignore: { type: "string", multiple: true, default: [] },
      json: { type: "boolean", default: false },
    },
  });

  if (positionals.length === 0) {
    console.error("usage: mdlinkcheck [--external] [--ignore <glob>] [--json] <path>...");
    return 2;
  }

  const files = await walkMarkdown(positionals, values.ignore as string[]);
  const results = [];
  for (const file of files) {
    const source = await readFile(file, "utf8");
    const links = extractLinks(source);
    results.push(...(await checkLinks(file, links, { external: values.external as boolean })));
  }

  const broken = results.filter((r) => !r.ok);
  console.log(values.json ? formatJson(results) : formatText(broken, files.length));
  return broken.length > 0 ? 1 : 0;
}

main().then(
  (code) => process.exit(code),
  (err) => {
    console.error(err);
    process.exit(2);
  },
);
