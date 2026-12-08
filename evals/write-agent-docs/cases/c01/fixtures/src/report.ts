import type { Result } from "./check.js";

export function formatText(broken: Result[], fileCount: number): string {
  if (broken.length === 0) return `checked ${fileCount} files, no broken links`;
  const lines = broken.map((r) => `${r.file}:${r.line}  ${r.url}  (${r.reason})`);
  lines.push("", `${broken.length} broken link${broken.length === 1 ? "" : "s"} in ${fileCount} files`);
  return lines.join("\n");
}

export function formatJson(results: Result[]): string {
  return JSON.stringify(results, null, 2);
}
