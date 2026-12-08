import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";

/** Expand files and directories into a sorted list of .md files. */
export async function walkMarkdown(paths: string[], ignore: string[]): Promise<string[]> {
  const found: string[] = [];
  for (const p of paths) await visit(p, found);
  const patterns = ignore.map(globToRegExp);
  return found.filter((f) => !patterns.some((re) => re.test(f))).sort();
}

async function visit(path: string, found: string[]): Promise<void> {
  const info = await stat(path);
  if (info.isDirectory()) {
    for (const entry of await readdir(path)) {
      if (entry === "node_modules" || entry.startsWith(".")) continue;
      await visit(join(path, entry), found);
    }
  } else if (path.endsWith(".md")) {
    found.push(path);
  }
}

function globToRegExp(glob: string): RegExp {
  const escaped = glob.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*\*/g, "\u0000").replace(/\*/g, "[^/]*");
  return new RegExp("^" + escaped.replace(/\u0000/g, ".*") + "$");
}
