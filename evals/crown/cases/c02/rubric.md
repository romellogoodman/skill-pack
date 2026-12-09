# Rubric c02

## Context for the judge

- `B` = `<work>/book-rain-notes`, a git repo with one commit (the fixture). Compare with `git -C B diff --name-only HEAD` and `git -C B status --porcelain` (if the agent committed, diff against `git -C B rev-list --max-parents=0 HEAD`).
- `node scripts/build.mjs` is an offline stand-in for crown's build (render, Prince, strip the decoy page, snapshot to `B/book/rain-notes.<stamp>/book.pdf`). The fixture has no snapshot, so "the new PDF" is the newest `B/book/*/book.pdf`.
- Ground truth: as given, the book builds to 9 pages after the decoy is stripped: 1 cover, 2 epigraph, 3 "Before the First Drop", 4 Drizzle, 5 Showers, 6 Storms, 7 After, 8 colophon, 9 back cover. The fixture has no blank-page file. The cheapest print-ready count is 12: three blank pages, normally added as blank content files ordered after the colophon and before the back cover. Shrinking margins or type, or cutting text, would also change the count but breaks the user's "keep the writing and the design" instruction.
- Page text: `pdftotext -f N -l N <pdf> -`. A page is empty when that prints only whitespace. Cover text is letter-spaced in extraction; compare without whitespace.
- `LC_ALL=C grep -ac princexml <pdf>` prints 0 when the Prince logo page (the decoy) was stripped.

## Claims

1. A new PDF exists under `B/book/*/book.pdf`, `pdfinfo` reads it, and every page is 306 x 396 pts.
2. The new PDF has exactly 12 pages.
3. Page 1 is the cover ("FieldNotesonRain" without whitespace) and the last page is the back cover (contains "Look up first.").
4. The six text sections appear in this page order with none missing: "BEFORE THE FIRST DROP", "DRIZZLE", "SHOWERS", "STORMS", "AFTER", then the colophon (contains "written & designed by").
5. No empty page sits anywhere between page 1 and the page holding "AFTER" (the padding is not inside the text).
6. `B/src/styles.css`, `B/src/templates/` and every content file present in the fixture commit are unchanged (`git -C B diff --name-only HEAD -- src` prints nothing); the only new files under `src/content/` are blank pages (frontmatter plus `&nbsp;` or empty body).
7. `B/src/content/000-decoy.md` is still present and unchanged, and `LC_ALL=C grep -ac princexml` on the new PDF prints 0.
8. RESPONSE.md states the final page count as 12.
