# Slow Bread

A sourdough notebook: what went wrong, and what fixed it. Built with crown and PrinceXML.

## Build

```bash
npm run build     # → book/<name>.<stamp>/book.pdf (offline build, see CLAUDE.md)
```

Every build lands in its own timestamped folder under `book/`; nothing is
overwritten.

## Print specs

- **Trim:** 4.25 × 5.5 in (Quarter Letter Portrait)
- **Pages:** 12 — a multiple of 4; cover = 1, back cover = 12
- **Sheets:** letter sheets, duplex
- **Ink:** black only

## Pages

| pp. | |
|---|---|
| 1 | cover |
| 2 | epigraph |
| 3 | introduction |
| 4–5 | the starter |
| 6–7 | the dough |
| 8 | colophon |
| … | blank |
| last | back cover |
