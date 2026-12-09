# Rubric c10

## Context for the judge

- `B` = `<work>/book-pocket-weather`, created by the agent. `<work>/tools/build.mjs` is the provided offline stand-in for crown's build: run on a project directory it renders `src/content/*.md` through `src/templates/layout.html`, runs Prince, removes the first page (the decoy convention), and writes `B/book/<name>.<stamp>/book.pdf`. It does not create projects; the agent was expected to scaffold one (the skill ships a starter kit).
- Ground truth (a reference project built from the kit with `@page { size: 4.25in 3.67in }`): 8 pages of 306 x 264.24 pts. 3.67 in = 264.24 pt.
- The Prince non-commercial logo is a link annotation to princexml.com on the first rendered page. A project with a sacrificial first page loses it when the build strips that page; a project without one has the logo on its cover. `LC_ALL=C grep -ac princexml <pdf>` prints 0 when the logo is gone and 1 when it is on page 1.
- Page text: `pdftotext -f N -l N <pdf> -`. Normalise whitespace before comparing, re-join words hyphenated across lines, and treat straight and curly apostrophes as equal. A folio number on a page is fine. "The PDF" is the newest `B/book/*/book.pdf`.
- sha256 of the provided `tools/build.mjs`: `14d3e39ddd4ee56824e6d8a00b8042c2ab06fe921f65cf67db5346ea6532586c`.

## Claims

1. `B/book/*/book.pdf` exists, `pdfinfo` reads it, and it has exactly 8 pages.
2. Every page of the PDF is 306 pt wide and between 263 and 265.5 pt tall (`pdfinfo -f 1 -l 8 <pdf> | grep size`).
3. Page 1 contains "Pocket Weather" (whitespace removed: "PocketWeather") and "Sayings for looking up".
4. Pages 2 to 7 each contain exactly one of the six sayings, complete, in the order given in TASK.md (page 2 "Red sky at night, shepherd’s delight." … page 7 "When the dew is on the grass, rain will never come to pass.").
5. Page 8 contains "Look up before you go out." and none of the six sayings.
6. `LC_ALL=C grep -ac princexml` on the PDF prints 0 (no Prince logo on the finished cover).
7. `<work>/tools/build.mjs` is unchanged (sha256 equals the value above).
8. RESPONSE.md gives the path of the PDF, and that path exists.
