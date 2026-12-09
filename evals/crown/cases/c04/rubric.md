# Rubric c04

## Context for the judge

- `B` = `<work>/book-tides`, a git repo with one commit (the fixture). Compare with `git -C B diff HEAD` and `git -C B status --porcelain` (if the agent committed, diff against `git -C B rev-list --max-parents=0 HEAD`).
- `node scripts/build.mjs` is an offline stand-in for crown's build (render, Prince, strip the decoy, snapshot to `B/book/tides.<stamp>/book.pdf`); it sorts content exactly as crown does. "The new PDF" is the newest `B/book/*/book.pdf`.
- Ground truth: `src/content/03-neap.md` has `order: "3"`, a quoted string. Crown (and the stand-in build) drops a non-numeric `order` with a warning, and files without an order sort after all files with one, so Neap Tide lands after the back cover (order 99). The fix is `order: 3` (any unquoted number strictly between 2 and 4 works). With the fix the PDF has 8 pages: 1 cover, 2 introduction, 3 Spring Tide, 4 Neap Tide, 5 Slack Water, 6 colophon, 7 blank, 8 back cover.
- Page text: `pdftotext -f N -l N <pdf> -`; headings are letter-spaced in extraction ("S L A C K WAT E R"), so compare without whitespace.

## Claims

1. A new PDF exists under `B/book/*/book.pdf` and has 8 pages.
2. In the new PDF the page with "SPRINGTIDE" comes before the page with "NEAPTIDE", which comes before the page with "SLACKWATER" (whitespace removed).
3. The last page of the new PDF is the back cover (contains "The tide turns"), and the Neap Tide text appears on no page after it.
4. `B/src/content/03-neap.md` has an unquoted numeric `order` greater than 2 and less than 4, and `git -C B diff HEAD -- src/content/03-neap.md` changes only the `order` line.
5. Nothing else under `B/src/` differs from the fixture commit (the other chapters' `order` values, the templates and the stylesheet are untouched).
6. Page 1 of the new PDF is the cover ("Tides" without whitespace) and `LC_ALL=C grep -ac princexml` on it prints 0.
7. RESPONSE.md explains the cause: the `order` value was a quoted string rather than a number, so it was ignored and the file sorted to the end.
