import works from "@/content/works.json";

export function allWorks() {
  return [...works].sort((a, b) => b.year - a.year);
}

export function workBySlug(slug) {
  return works.find((w) => w.slug === slug) ?? null;
}
