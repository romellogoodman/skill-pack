import { readFileSync } from "node:fs";

const flags = JSON.parse(readFileSync(new URL("../config/flags.json", import.meta.url), "utf8"));
const problems = [];
const seen = new Set();
for (const f of flags) {
  if (seen.has(f.key)) problems.push(`${f.key}: duplicate key`);
  seen.add(f.key);
  if (typeof f.enabled !== "boolean") problems.push(`${f.key}: enabled must be true or false`);
  if (!(f.rolloutPercent >= 0 && f.rolloutPercent <= 100)) problems.push(`${f.key}: rolloutPercent must be 0-100`);
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${flags.length} flags OK`);
