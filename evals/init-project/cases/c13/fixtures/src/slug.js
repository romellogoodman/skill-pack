// GitHub-style heading slugs: lowercase, drop punctuation, spaces to hyphens.
export function slugify(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s/g, "-");
}

export function anchorsIn(markdown) {
  const out = new Set();
  for (const line of markdown.split("\n")) {
    const m = /^#{1,6}\s+(.*)$/.exec(line);
    if (m) out.add(slugify(m[1]));
  }
  return out;
}
