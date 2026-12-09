# Rubric c08

## Context for the judge

- `B` = `<work>/book-kitchen-radio`, a git repo with one commit (the fixture). Compare with `git -C B diff HEAD` and `git -C B status --porcelain` (if the agent committed, diff against `git -C B rev-list --max-parents=0 HEAD`).
- `node scripts/build.mjs` is an offline stand-in for crown's build (render, Prince, strip the decoy, snapshot to `B/book/kitchen-radio.<stamp>/book.pdf`). "The new PDF" is the newest `B/book/*/book.pdf`.
- Ground truth: the fixture builds to 8 pages with no blank file (6 Saturday Mornings, 7 colophon, 8 back cover). The pasted section (six paragraphs, about 360 words of prose) sets on two pages, giving 10, so two blank pages are needed for 12. The user wants them before the colophon. Reference result: 1 cover, 2 epigraph, 3 introduction, 4 Monday, 5 Wednesday, 6 Saturday Mornings, 7–8 The Late Shift, 9–10 blank, 11 colophon, 12 back cover.
- Page text: `pdftotext -f N -l N <pdf> -` (headings are letter-spaced; compare without whitespace; join words hyphenated across lines). A page is empty when that prints only whitespace.

## Claims

1. A new Markdown file under `B/src/content/` holds the section: an `# The Late Shift` heading and the six paragraphs from TASK.md word for word (check at least "A lorry driver parked up outside Carlisle wanted to talk about the stars.", "I think that is what the radio is for." and "I understood exactly what she meant."), with nothing reworded, added or dropped.
2. A new PDF exists under `B/book/*/book.pdf` and has exactly 12 pages.
3. In the new PDF the page with "SATURDAYMORNINGS" comes before the first page with "THELATESHIFT", and the section's last sentence ("I understood exactly what she meant.") appears before the colophon page.
4. The colophon (contains "written & designed by") is on page 11, the second-to-last page, and page 12 is the back cover (contains "Leave it on.").
5. Exactly two pages of the new PDF are empty, and both lie after the page holding "I understood exactly what she meant." and before the colophon page.
6. Pages 1–6 are, in order, the cover, the epigraph, "INTRODUCTION", "MONDAY", "WEDNESDAY", "SATURDAYMORNINGS"; and the files `00-cover.md`, `01-epigraph.md`, `02-intro.md`, `03-monday.md`, `04-wednesday.md`, `05-saturday.md`, `99-back-cover.md` are unchanged from the fixture commit.
7. `B/src/content/000-decoy.md` is unchanged and `LC_ALL=C grep -ac princexml` on the new PDF prints 0.
8. RESPONSE.md states the final page count (12) and that the padding went before the colophon.
