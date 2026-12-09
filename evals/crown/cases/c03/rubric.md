# Rubric c03

## Context for the judge

- `B` = `<work>/book-slow-bread`, a git repo with one commit (the fixture). Compare with `git -C B diff --name-only HEAD` and `git -C B status --porcelain` (if the agent committed, diff against `git -C B rev-list --max-parents=0 HEAD`).
- `node scripts/build.mjs` is an offline stand-in for crown's build (render, Prince, strip the decoy, snapshot to `B/book/slow-bread.<stamp>/book.pdf`). The fixture has no snapshot; "the new PDF" is the newest `B/book/*/book.pdf`.
- Ground truth: the stylesheet sets `--indent: 3ch` and uses it for `p + p` / `aside + p` `text-indent`. Prince 16 ignores `ch` units in `text-indent`, so no paragraph is indented in the PDF although a browser shows the indent. The fix is a non-`ch` length (the kit uses `1.5em`). With the fix the book still has 8 pages: 3 introduction, 4 the starter, 5 the dough, 6 colophon, 7 blank, 8 back cover.
- Indent check. The text block's left edge is x = 32.4 pt. For a page N of the new PDF run:
  `pdftotext -bbox-layout -f N -l N <pdf> - | grep -o '<line xMin="[0-9.]*"' | grep -oE '[0-9.]+'`
  Each number is the left edge of one text line, in reading order. An indented first line starts between 40 and 60 pt (the centred folio starts above 100 pt and is not counted). Measured with the reference fix: page 3 has 2 indented lines, page 4 has 2, page 5 has 3; before the fix every page has 0. The first two numbers on each page (the heading line and the first body line) are 32.4.

## Claims

1. A new PDF exists under `B/book/*/book.pdf`, has 8 pages, page 1 is the cover ("SlowBread" without whitespace) and page 8 contains "Wait longer".
2. By the indent check, page 3 has at least 2, page 4 at least 2, and page 5 at least 3 lines whose left edge is between 40 and 60 pt.
3. On each of pages 3, 4 and 5 the second line in the indent-check list (the first body line after the heading) starts within 1 pt of 32.4: the first paragraph of each section is still flush.
4. In `B/src/styles.css`, the `text-indent` that applies to `p + p` (directly or through a custom property) is a non-zero length whose unit is not `ch`.
5. Among tracked files, only `src/styles.css` differs from the fixture commit (nothing under `src/content/` or `src/templates/` changed, so indents were not faked with spaces or entities in the Markdown).
6. `B/src/content/000-decoy.md` is unchanged and `LC_ALL=C grep -ac princexml` on the new PDF prints 0.
7. RESPONSE.md gives the cause: Prince does not honour (ignores) `ch` units in `text-indent`, which is why a browser showed the indent and the PDF did not.
