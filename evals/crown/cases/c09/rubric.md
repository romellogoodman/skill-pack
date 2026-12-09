# Rubric c09

## Context for the judge

- `B` = `<work>/book-small-hours`, a git repo with one commit (the fixture). Compare with `git -C B diff --name-only HEAD` and `git -C B status --porcelain` (if the agent committed, diff against `git -C B rev-list --max-parents=0 HEAD`).
- `node scripts/build.mjs` is an offline stand-in for crown's build (render, Prince, strip the decoy, snapshot to `B/book/small-hours.<stamp>/book.pdf`). "The new PDF" is the newest `B/book/*/book.pdf`.
- Ground truth: the fixture is 12 pages and already contains one blank page (`98-blank.md`, page 11). Adding one page makes 13; the cheapest count that folds is 12, by dropping the existing blank. Reference result: 1 cover, 2 epigraph, 3 introduction, 4 station kiosk, 5 bakery, 6 launderette, 7 bridge, 8 taxi office, 9 night bus, 10 opening hours, 11 colophon, 12 back cover. (Padding to 16 instead costs a second sheet and fails claim 2.)
- Folio map for a 12-page saddle-stitched book (three folios nested, outermost first). Each folio's four pages sum to 26:
  - folio 1 (outermost): outside face 12 | 1, inside face 2 | 11
  - folio 2: outside 10 | 3, inside 4 | 9
  - folio 3 (centre): outside 8 | 5, inside 6 | 7
  Left/right order within a face may be written either way, and "outside/inside" may be called "front/back"; what must hold is the pairing on each face and which two faces belong to the same folio.
- Page text: `pdftotext -f N -l N <pdf> -`; headings are letter-spaced in extraction, so compare without whitespace. A page is empty when that prints only whitespace.

## Claims

1. A new PDF exists under `B/book/*/book.pdf`, and the opening-hours page is the page immediately after the page holding "THENIGHTBUS" and before the colophon (contains "written & designed by"); it shows the heading and all six lines (Station kiosk, Back door bakery, Launderette, Taxi office, N7 night bus, The bridge, with their hours).
2. The new PDF has exactly 12 pages.
3. Page 1 is the cover ("SmallHours" without whitespace), the last page is the back cover (contains "Plenty is open."), and no page of the new PDF is empty.
4. `B/README.md` contains a folio map with three folios whose face pairings are exactly {12, 1} with {2, 11}, {10, 3} with {4, 9}, and {8, 5} with {6, 7}, each pair of faces grouped under the same folio.
5. The folio map contains no other pairing and no fourth folio (it describes the 12 pages actually built, not 13 or 16).
6. `B/README.md`'s page table matches the new PDF: it lists 12 pages with the opening-hours page at 10, the colophon at 11 and the back cover at 12, and its stated page count is 12.
7. The content files for the cover, epigraph, introduction, the six place chapters, colophon and back cover are unchanged from the fixture commit (only the new page was added and the blank removed).
8. RESPONSE.md states the final page count and how the count was kept at a multiple of four (the existing blank was dropped or replaced).
