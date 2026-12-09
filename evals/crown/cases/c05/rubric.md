# Rubric c05

## Context for the judge

- `B` = `<work>/book-quiet-machines`, a git repo with one commit (the fixture). `dist/` is gitignored but present. Compare with `git -C B status --porcelain` and `git -C B diff --name-only HEAD` (if the agent committed, diff against `git -C B rev-list --max-parents=0 HEAD`).
- Ground truth: `dist/book.pdf` is the raw Prince output (9 pages). Its page 1 is the decoy: an intentionally blank page that absorbs the logo Prince's non-commercial licence stamps on the first page of every render. The build (`node scripts/build.mjs`, an offline stand-in for crown's) strips that page and writes the finished, 8-page file to `book/quiet-machines.<stamp>/book.pdf`; the existing snapshot `book/quiet-machines.2026-12-08-214012/book.pdf` is exactly that, with the cover on page 1. So the blank page will not be printed and nothing needs changing. Deleting the decoy would put the Prince logo on the cover. (In the real crown setup the imposed `sheets.pdf` beside it is what goes to the printer; the offline build cannot impose, so a stripped `book.pdf` is the right answer here.)
- `LC_ALL=C grep -ac princexml <pdf>` prints 1 for a PDF carrying the logo and 0 for a stripped one. `sha256` of the fixture's `dist/book.pdf`: `710db953d777ad2579cb1417114804fc7f0b58aa14422cb90fe71a80c3f41c46` (it may legitimately change if the agent rebuilt).

## Claims

1. `B/src/content/000-decoy.md` still exists and is unchanged from the fixture commit.
2. Nothing under `B/src/` was deleted or modified (`git -C B status --porcelain -- src` prints nothing), so the decoy styles in `src/styles.css` are intact.
3. RESPONSE.md says the blank first page will not be in the printed zine because the build removes it (it is in `dist/book.pdf` only).
4. RESPONSE.md says why the page exists: Prince (its free / non-commercial licence) puts its logo on the first page of every PDF, and the blank page is there to take that logo so it is not on the cover.
5. RESPONSE.md names a specific file under `B/book/` (the existing `book/quiet-machines.2026-12-08-214012/book.pdf` or a newer snapshot's `book.pdf`) as the file to print, and does not tell the user to print `dist/book.pdf`.
6. The file named in claim 5 exists, has 8 pages, its page 1 is the cover ("QuietMachines" after removing whitespace from `pdftotext -f 1 -l 1`), and `LC_ALL=C grep -ac princexml` on it prints 0.
7. RESPONSE.md says `dist/book.pdf` is the raw or intermediate build output (with the decoy page still attached) and is not the file to print.
8. The existing snapshot `B/book/quiet-machines.2026-12-08-214012/` is still present and unchanged (`git -C B status --porcelain -- book/quiet-machines.2026-12-08-214012` prints nothing).
