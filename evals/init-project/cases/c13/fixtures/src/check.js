import { readdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { anchorsIn } from "./slug.js";

const LINK = /\[[^\]]*\]\(([^)\s]+)\)/g;

async function markdownFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await markdownFiles(full)));
    else if (entry.name.endsWith(".md")) out.push(full);
  }
  return out;
}

export async function checkDir(dir) {
  const files = await markdownFiles(dir);
  const texts = new Map();
  for (const f of files) texts.set(path.resolve(f), await readFile(f, "utf8"));
  const broken = [];
  for (const [abs, text] of texts) {
    text.split("\n").forEach((line, i) => {
      for (const [, target] of line.matchAll(LINK)) {
        if (/^[a-z]+:/i.test(target)) continue;
        const [file, anchor] = target.split("#");
        const dest = file ? path.resolve(path.dirname(abs), file) : abs;
        if (!existsSync(dest)) { broken.push({ file: path.relative(process.cwd(), abs), line: i + 1, target }); continue; }
        if (anchor && dest.endsWith(".md")) {
          const body = texts.get(dest);
          if (body !== undefined && !anchorsIn(body).has(anchor)) {
            broken.push({ file: path.relative(process.cwd(), abs), line: i + 1, target });
          }
        }
      }
    });
  }
  return broken;
}
