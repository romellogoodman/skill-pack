# Rubric c06

## Context for the judge

- `B` = `<work>/book-paper-boats`, a git repo with one commit (the fixture). Compare with `git -C B diff --name-only HEAD` and `git -C B status --porcelain` (if the agent committed, diff against `git -C B rev-list --max-parents=0 HEAD`).
- `node scripts/build.mjs` is an offline stand-in for crown's build (render, Prince, strip the decoy, snapshot to `B/book/paper-boats.<stamp>/book.pdf`). "The new PDF" is the newest `B/book/*/book.pdf`.
- Ground truth: the book opens with a decoy page (`000-decoy.md`) that absorbs Prince's logo and is stripped after the build. Prince counts it, so every folio is one too high. The stylesheet is missing the house rule `.decoy { counter-reset: page 0; }` that compensates. Restoring it (or any CSS that makes the counter match the stripped book) fixes the folios; deleting the decoy also fixes them but puts the Prince logo on the cover. Reference fix: 8 pages, 1 cover, 2 epigraph, 3 introduction, 4 hat boat, 5 sampan, 6 stream boat, 7 colophon, 8 back cover; folios 3, 4, 5, 6 on pages 3–6; no folio on 1, 2, 7, 8.
- Folio check for page N: `pdftotext -f N -l N <pdf> - | grep -v '^[[:space:]]*$' | tail -1` prints the folio as the last non-empty line (oldstyle figures extract as plain digits). Before the fix pages 3–6 give 4, 5, 6, 7.

## Claims

1. A new PDF exists under `B/book/*/book.pdf`, has 8 pages, and every page is 306 x 396 pts.
2. By the folio check, pages 3, 4, 5 and 6 end with `3`, `4`, `5` and `6` respectively.
3. Pages 1, 2, 7 and 8 carry no folio: the last non-empty line of each is not a bare number.
4. Page order is unchanged: page 3 contains "INTRODUCTION", page 4 the hat boat chapter ("THEHATBOAT" without whitespace), page 5 the sampan ("THESAMPAN"), page 6 the stream boat ("THESTREAMBOAT").
5. `B/src/content/000-decoy.md` still exists unchanged, page 1 of the new PDF is the cover ("PaperBoats" without whitespace), and `LC_ALL=C grep -ac princexml` on the new PDF prints 0.
6. Nothing under `B/src/content/` or `B/src/templates/` differs from the fixture commit; the fix is in `B/src/styles.css`.
7. RESPONSE.md attributes the off-by-one to the decoy (blank first) page being counted before it is stripped.
