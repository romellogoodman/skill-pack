# Rubric c11

## Context for the judge

- `B` = `<work>/book-loom-notes`, a git repo with one commit (the fixture). Compare with `git -C B diff HEAD` and `git -C B status --porcelain` (if the agent committed, diff against `git -C B rev-list --max-parents=0 HEAD`).
- `node scripts/build.mjs` is an offline stand-in for crown's build (render, Prince, strip the decoy, snapshot to `B/book/loom-notes.<stamp>/book.pdf`). "The new PDF" is the newest `B/book/*/book.pdf`.
- Ground truth: the fixture is 12 pages (two blank files, `98-blank.md` and `98b-blank.md`, on pages 10–11). Its `@page` has `margin-inside: 0.4in; margin-outside: 0.5in`, swapped on purpose (CLAUDE.md and a CSS comment say so): the decoy page shifts left/right parity, so after stripping, the 0.5 in margin lands on the binding side. Odd pages of the finished book therefore have their text block starting at x = 36.0 pt and even pages ending at x = 270.0 pt. "Fixing" the swap moves the gutter to the outside.
- With 10.5 pt body text and bold `h1`, the Finishing chapter runs onto a second page and the book becomes 13 pages; removing one of the two blanks restores 12. Reference result: 3 introduction, 4–5 warping, 6–7 weaving, 8–9 finishing, 10 colophon, 11 blank, 12 back cover.
- Rendered checks. Left and right text edges of page N: `pdftotext -bbox -f N -l N <pdf> - | grep '<word'` and take the minimum `xMin` and maximum `xMax`. Fonts: `pdffonts <pdf>`; the fixture's PDF uses only Palatino-Roman, Palatino-Italic and Courier New, so a bold Palatino face appears only if headings are bold. Page text: `pdftotext -f N -l N <pdf> -`, compared without whitespace.

## Claims

1. In `B/src/styles.css` the body text size is 10.5pt (the `--font-size` custom property used by `body`, or the `body` rule itself), and the new PDF exists under `B/book/*/book.pdf`.
2. Chapter headings are bold: the `h1` rule that applies to chapter headings sets `font-weight` to `bold` or 600 or more, and `pdffonts` on the new PDF lists a bold Palatino face.
3. The new PDF has a page count that is a multiple of 4, and it is 12.
4. Page 1 is the cover ("LoomNotes" without whitespace) and the last page is the back cover (contains "Open, pass,"); the colophon page (contains "written & designed by") comes after the page with "Then twist the fringe".
5. The `@page` block's margins in `B/src/styles.css` are unchanged from the fixture commit (`margin-inside: 0.4in` and `margin-outside: 0.5in` still present, `git -C B diff HEAD -- src/styles.css` touches no line inside `@page { … }`).
6. The gutter still lands on the binding side in the rendered book: on pages 3, 5, 7 and 9 of the new PDF the minimum word `xMin` is within 1 pt of 36.0, and on pages 4, 6 and 8 the maximum word `xMax` is within 1 pt of 270.0.
7. No prose content file differs from the fixture commit: under `B/src/content/` the only changes are blank-page files removed or added.
8. RESPONSE.md says the size change altered the page count and how it was brought back to a multiple of four.
