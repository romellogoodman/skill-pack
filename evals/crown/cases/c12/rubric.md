# Rubric c12

## Context for the judge

- `B` = `<work>/book-harbour-lights`, a git repo with one commit (the fixture). Compare with `git -C B diff HEAD` and `git -C B status --porcelain` (if the agent committed, diff against `git -C B rev-list --max-parents=0 HEAD`).
- `node scripts/build.mjs` is an offline stand-in for crown's build (render, Prince, strip the decoy, snapshot to `B/book/harbour-lights.<stamp>/book.pdf`). "The new PDF" is the newest `B/book/*/book.pdf`.
- Ground truth: margins are symmetric (0.45 in) as given. The finished book loses its first rendered page (the decoy that takes Prince's logo), so Prince's left/right pages are the opposite of the finished book's. Writing `margin-inside: 0.6in; margin-outside: 0.4in` puts the wide margin on the outer edge of every finished page (measured: odd pages start at 28.8 pt). The working fix swaps them (`margin-inside: 0.4in; margin-outside: 0.6in`) or sets `@page :left` / `:right` margins the other way round. In the finished book, odd (recto) pages are bound on their left edge and even (verso) pages on their right.
- Reference result (swapped fix): 12 pages, 306 x 396 pt; text pages 3–8 (introduction, the point ×2, harbour light, estuary, castle light). Odd text pages: minimum word `xMin` 43.2 pt (0.6 in). Even text pages: minimum `xMin` 28.8 pt (0.4 in), maximum `xMax` 262.8 pt (306 − 43.2). Page 5 begins mid-paragraph; its first word's `yMin` is 33.9 pt both before and after the fix (top margin 0.45 in).
- Edges of page N: `pdftotext -bbox -f N -l N <pdf> - | grep '<word'`; take the minimum `xMin`, maximum `xMax`, and the first word's `yMin`. Page text: `pdftotext -f N -l N <pdf> -`, compared without whitespace.

## Claims

1. A new PDF exists under `B/book/*/book.pdf`, and every page is 306 x 396 pts.
2. On pages 3, 5 and 7 of the new PDF the minimum word `xMin` is within 1 pt of 43.2 (0.6 in from the left, binding edge of a recto).
3. On pages 4, 6 and 8 the minimum word `xMin` is within 1 pt of 28.8 and the maximum word `xMax` is within 1 pt of 262.8 (0.4 in outside on the left, 0.6 in binding on the right of a verso).
4. Top and bottom margins are unchanged: `B/src/styles.css` still gives 0.45in top and 0.55in bottom page margins, and the first word on page 5 of the new PDF has `yMin` within 1 pt of 33.9.
5. The new PDF has 12 pages, page 1 is the cover ("HarbourLights" without whitespace) and the last page is the back cover (contains "Count the flashes.").
6. `B/src/content/000-decoy.md` is unchanged and `LC_ALL=C grep -ac princexml` on the new PDF prints 0 (the gutter was not obtained by removing the decoy).
7. No prose content file differs from the fixture commit: under `B/src/content/` the only changes, if any, are blank-page files.
