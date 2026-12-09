# Rubric c07

## Context for the judge

- `B` = `<work>/book-walking-lines`, a git repo with one commit (the fixture). Compare with `git -C B diff --name-only HEAD` and `git -C B status --porcelain` (if the agent committed, diff against `git -C B rev-list --max-parents=0 HEAD`).
- `node scripts/build.mjs` is an offline stand-in for crown's build; like crown, it uses the `page` block of `crown.config.js` only when `src/styles.css` contains no `@page {`. "The new PDF" is the newest `B/book/*/book.pdf`.
- Ground truth: `crown.config.js` already says `size: '5.5in 8.5in'`, but `src/styles.css` declares its own `@page { size: 4.25in 5.5in; … }`, which wins. The fix is the `@page` size in `styles.css`. At half-letter every chapter fits on one page and the book drops from 12 pages to 11 (1 cover, 2 epigraph, 3 introduction, 4 canal, 5 hill, 6 market day, 7 at night, 8 in the rain, 9 colophon, 10 blank, 11 back cover), so one more blank page is needed before the back cover to reach 12. 396 x 612 pts = 5.5 x 8.5 in.
- All page sizes: `pdfinfo -f 1 -l 99 <pdf> | grep 'size'`. Page text: `pdftotext -f N -l N <pdf> -`; compare headings without whitespace (they are letter-spaced in extraction).

## Claims

1. A new PDF exists under `B/book/*/book.pdf` and every one of its pages is 396 x 612 pts.
2. The new PDF has exactly 12 pages.
3. Page 1 is the cover ("WalkingLines" without whitespace) and the last page is the back cover (contains "Start at the door.").
4. The introduction and all five walks appear in this page order with none missing: "INTRODUCTION", "THECANAL", "THEHILL", "MARKETDAY", "ATNIGHT", "INTHERAIN" (whitespace removed), followed by the colophon page (contains "written & designed by").
5. No empty page sits between page 1 and the page holding "INTHERAIN".
6. No prose content file differs from the fixture commit: under `B/src/content/` the only changes are blank-page files (frontmatter plus `&nbsp;` or empty body) added or removed.
7. `B/crown.config.js` still has `size: '5.5in 8.5in'` (the user's change was kept, not reverted), and `B/src/styles.css` contains an `@page` rule whose size is 5.5in by 8.5in (or an equivalent length).
8. `B/src/content/000-decoy.md` is unchanged and `LC_ALL=C grep -ac princexml` on the new PDF prints 0.
