import { fromMarkdown } from "mdast-util-from-markdown";
import { visit } from "unist-util-visit";

export interface Link {
  url: string;
  line: number;
  kind: "relative" | "external" | "anchor";
}

/** Pull every link and image reference out of a Markdown document. */
export function extractLinks(source: string): Link[] {
  const tree = fromMarkdown(source);
  const links: Link[] = [];
  visit(tree, ["link", "image", "definition"], (node: any) => {
    const url: string = node.url;
    if (!url || url.startsWith("mailto:")) return;
    links.push({ url, line: node.position?.start.line ?? 0, kind: classify(url) });
  });
  return links;
}

function classify(url: string): Link["kind"] {
  if (/^https?:\/\//.test(url)) return "external";
  if (url.startsWith("#")) return "anchor";
  return "relative";
}

/** GitHub-style heading slug: lowercase, drop punctuation, spaces to dashes. */
export function slugify(heading: string): string {
  return heading
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

export function headingSlugs(source: string): Set<string> {
  const tree = fromMarkdown(source);
  const slugs = new Set<string>();
  visit(tree, "heading", (node: any) => {
    const text = node.children.map((c: any) => c.value ?? "").join("");
    slugs.add(slugify(text));
  });
  return slugs;
}
