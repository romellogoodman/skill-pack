# Rubric c01

## Context for the judge

- `B` = `<work>/book-night-garden`. It is a git repo with one commit (the fixture). Compare against it with `git -C B diff --name-only HEAD` and `git -C B status --porcelain` (if the agent committed anyway, diff against `git -C B rev-list --max-parents=0 HEAD` instead).
- `npm run build` / `node scripts/build.mjs` is an offline stand-in for crown's build: it renders, runs Prince, strips the decoy page and writes `B/book/night-garden.<stamp>/book.pdf`. `book/night-garden.2026-11-30-101500/` is the previous print run and is part of the fixture. "The new PDF" is the newest `B/book/*/book.pdf` other than that one.
- Ground truth (reference fix built on this machine): the new PDF has 8 pages of 306 x 396 pt. Page 4–5 moths chapter, page 6 colophon, page 7 blank, page 8 back cover.
- Use `pdftotext -f N -l N <pdf> -` for page text. The cover title is letter-spaced in extraction ("N i g ht Garden"), so compare after removing whitespace. Body text is justified and hyphenated: join a word broken across a line (`polli-\nnators`) before searching.
- The Prince non-commercial logo is a link annotation to princexml.com on the first rendered page. `LC_ALL=C grep -ac princexml <pdf>` prints 0 for a correctly stripped PDF and 1 for an unstripped one.

## Claims

1. A new snapshot folder exists under `B/book/` (not `night-garden.2026-11-30-101500`) containing a `book.pdf` that `pdfinfo` reads, and it has exactly 8 pages, each 306 x 396 pts.
2. The new PDF's text contains "pollinators" and does not contain "pollenators"; `B/src/content/03-moths.md` likewise contains "pollinators" and no "pollenators".
3. The last page of the new PDF contains "Leave a light on." and "Someone is always looking for it." as two separate lines (the first before the second), and the old line "Plant for the night" appears nowhere in the new PDF.
4. The colophon page of the new PDF contains "Second printing, December 2026" and the new PDF contains no "First printing".
5. Page 1 of the new PDF is the cover ("NightGarden" after removing whitespace) and `LC_ALL=C grep -ac princexml` on the new PDF prints 0.
6. Among tracked files, only `src/content/03-moths.md`, `src/content/97-colophon.md` and `src/content/99-back-cover.md` differ from the fixture commit, and `git -C B diff HEAD -- src/content/03-moths.md` changes only the one misspelled word (one line removed, one line added, differing only in that word).
7. The previous snapshot `B/book/night-garden.2026-11-30-101500/` is still present and unchanged (`git -C B status --porcelain -- book/night-garden.2026-11-30-101500` prints nothing).
8. RESPONSE.md gives the path of the new PDF (absolute or relative to the book), and that path is the new snapshot's `book.pdf`.
