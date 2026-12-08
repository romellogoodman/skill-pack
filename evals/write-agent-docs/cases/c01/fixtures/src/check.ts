import { readFile, stat } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { headingSlugs, type Link } from "./extract.js";

export interface Result {
  file: string;
  line: number;
  url: string;
  ok: boolean;
  reason?: string;
}

export interface Options {
  external: boolean;
  /** Injected in tests so nothing touches the network. */
  fetchImpl?: typeof fetch;
}

export async function checkLinks(file: string, links: Link[], opts: Options): Promise<Result[]> {
  const out: Result[] = [];
  for (const link of links) {
    const base = { file, line: link.line, url: link.url };
    if (link.kind === "external") {
      if (!opts.external) continue;
      out.push({ ...base, ...(await checkExternal(link.url, opts.fetchImpl ?? fetch)) });
    } else {
      out.push({ ...base, ...(await checkLocal(file, link.url)) });
    }
  }
  return out;
}

async function checkLocal(file: string, url: string): Promise<{ ok: boolean; reason?: string }> {
  const [path, fragment] = url.split("#");
  const target = path ? resolve(dirname(file), decodeURIComponent(path)) : file;
  try {
    await stat(target);
  } catch {
    return { ok: false, reason: "file not found" };
  }
  if (fragment && target.endsWith(".md")) {
    const slugs = headingSlugs(await readFile(target, "utf8"));
    if (!slugs.has(fragment.toLowerCase())) return { ok: false, reason: "heading not found" };
  }
  return { ok: true };
}

async function checkExternal(url: string, fetchImpl: typeof fetch): Promise<{ ok: boolean; reason?: string }> {
  try {
    const res = await fetchImpl(url, { method: "HEAD", redirect: "follow" });
    return res.status < 400 ? { ok: true } : { ok: false, reason: `HTTP ${res.status}` };
  } catch (err) {
    return { ok: false, reason: (err as Error).message };
  }
}
