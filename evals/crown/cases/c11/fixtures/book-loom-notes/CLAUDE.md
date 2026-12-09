# Loom Notes

A quarter-letter zine (4.25 × 5.5 in, 12 pages) — six months of learning to weave on a table loom —
built with **crown** and PrinceXML. README.md has the page plan and print specs.

## Commands

- `npm run build` / `node scripts/build.mjs` — offline build (this machine has
  no network and no crown checkout): render, Prince, strip the decoy, snapshot
  → `book/<name>.<stamp>/book.pdf` (proof). No imposition offline.
- `node scripts/build.mjs --raw` — `dist/book.pdf` only, decoy still attached
- Requires `prince` and poppler (`pdfinfo`, `pdfseparate`, `pdfunite`) on PATH

## Map

- `src/content/*.md` — one file per section, ordered by `order` frontmatter;
  `template` / `class` frontmatter pick the partial in `src/templates/partials/`
- `src/styles.css` — all typography **and** all page geometry (`@page`)
- `scripts/build.mjs` — the offline build

## Invariants — read before editing

- Page geometry lives ONLY in `src/styles.css` (`@page`); crown skips the
  config `page` block whenever the stylesheet has any `@page`.
- The first content file is a decoy (`000-decoy.md`, `order: -1`) that
  absorbs the Prince non-commercial logo; `scripts/build.mjs` strips it.
  This book wants a 0.5 in gutter, so `margin-inside` and `margin-outside`
  in `@page` are SWAPPED on purpose: the decoy shifts left/right parity by
  one, and after it is stripped the 0.5 in "outside" margin lands on the
  binding side. Do not "fix" them. `.decoy { counter-reset: page 0 }`
  keeps folios honest (cover = 1).
- The stripped PDF must be a multiple of 4 pages, cover first, back cover
  last. Add or remove blanks *before* the back cover.
- `order` is a YAML number. Source Markdown uses real typographic quotes
  and dashes — crown does no smart-quote conversion.
- After any change, rebuild and proof the snapshot PDF page by page.
