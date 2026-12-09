#!/usr/bin/env node
import { checkDir } from "../src/check.js";

const dir = process.argv[2] || ".";
const broken = await checkDir(dir);
for (const b of broken) console.log(`${b.file}:${b.line}  ${b.target}`);
if (broken.length) {
  console.error(`${broken.length} broken link${broken.length === 1 ? "" : "s"}`);
  process.exit(1);
}
