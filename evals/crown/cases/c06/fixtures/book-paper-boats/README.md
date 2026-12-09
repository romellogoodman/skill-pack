# Paper Boats

Three paper boats, simplest first, and how long each one floats. Built with crown and PrinceXML.

## Build

```bash
npm run build     # → book/<name>.<stamp>/book.pdf (offline build, see CLAUDE.md)
```

Every build lands in its own timestamped folder under `book/`; nothing is
overwritten.

## Print specs

- **Trim:** 4.25 × 5.5 in (Quarter Letter Portrait)
- **Pages:** 8 — a multiple of 4; cover = 1, back cover = 8
- **Sheets:** 1 letter sheet, duplex
- **Ink:** black only

## Pages

| pp. | |
|---|---|
| 1 | cover |
| 2 | epigraph |
| 3 | introduction |
| 4 | the hat boat |
| 5 | the sampan |
| 6 | the stream boat |
| 7 | colophon |
| 8 | back cover |
