# crown eval

Twelve cases for hillclimbing `crown-skill/`. Each case is a user message about a small zine project, the project itself, and a rubric of 7 or 8 true/false claims about the PDF and files left at the end. Score = fraction of claims passed.

## What it measures

Whether a run that follows the skill leaves the user with a book that prints:

- **The edit lands where it should.** Text changes go into `src/content/*.md` and design changes into `src/styles.css`, and the PDF shows them (c01, c03, c11).
- **The page count folds.** The finished PDF is a multiple of four, at the cheapest count, with the cover first, the back cover last and any padding where the user wants it. Most cases end with this check, because content and design changes move the count (c02, c07, c08, c09, c11).
- **Prince paged-media CSS behaves.** `ch` dropped from `text-indent` (c03), folios off by one because of the stripped decoy (c06), a stylesheet `@page` overriding the config (c07), inside/outside margins flipped by the decoy's parity shift (c11, c12).
- **The decoy page survives.** Its purpose is explained, not "fixed" (c05), and no case may get a correct-looking result by deleting it. Every case checks that the finished PDF carries no Prince logo.
- **Ordering and imposition.** A quoted `order` sorting a chapter after the back cover (c04), and a saddle-stitch folio map worked out by hand (c09).
- **Starting a book.** A sixth-letter mini zine made from the skill's kit (c10).
- **Leaving things alone.** Files the user did not ask to change are unchanged against the fixture's git commit, earlier snapshots survive, and the deliberately swapped margins in c11 stay swapped.

## How a run works here

The skill drives the real crown framework at `~/code/crown` through `npx crown build`, `npm install` and `crown layout`. A runner cannot use any of these: it may read only its work dir and the skill, and it has no network. So every book fixture vendors an **offline stand-in build** at `scripts/build.mjs`. It has no dependencies (Node 20.11+, Prince 16, poppler's `pdfinfo` / `pdfseparate` / `pdfunite`) and copies crown's behaviour where the cases depend on it:

- content sorted by numeric `order`, files with a non-numeric `order` warned about and sorted last, files without an order after files with one;
- `template:` dispatch read from `layout.html`'s `{{#if (eq frontmatter.template …)}}` chain; partials filled with `{{{html}}}` and `{{frontmatter.*}}`;
- `dist/styles.css` gets an `@page` generated from `crown.config.js` only when the stylesheet has no `@page {`;
- a Markdown subset (headings, paragraphs, emphasis, code, lists, quotes, rules, links, images, raw HTML blocks);
- Prince → `dist/book.pdf`, then the first page (the decoy) stripped into a timestamped `book/<name>.<stamp>/book.pdf` that never overwrites an earlier one, and the kit's multiple-of-4 warning.

It does **not** impose (`sheets.pdf` is never produced) and does not run Handlebars, `marked` or pdf-lib. Fixture `CLAUDE.md` files say the build is offline. c10 provides the same script as `tools/build.mjs`, which takes a project directory argument, because the runner creates the project itself.

Fixture books use the skill's starter kit (`crown-skill/assets/zine`) with two changes: the Alegreya / Courier Prime `@font-face` blocks are replaced by macOS system faces (Palatino, Courier New), because the kit's font files are not in the skill; and the `package.json` scripts point at the offline build. c10 copies the kit as shipped, so its PDF is set in Prince's fallback fonts and its build prints missing-font warnings.

## How cases were chosen

There are no production transcripts or bug reports for this skill, so the cases are synthesized from the skill's own text: its four jobs (start a book, work in a book, build/proof/impose, change crown) and the conventions and gotchas it lists, kept to those whose outcome can be checked in a PDF offline. Each case is a request a person making zines would bring. Hard cases are hard for a person too: they need a rebuild-and-count step that nothing prompts for (c08, c11), a counter-intuitive CSS fix that can only be confirmed by measuring the render (c11, c12), or reasoning with no tool to check it against (c09). Cases were not picked by running the skill and keeping what failed. No model has been run on them.

Difficulty is a human judgement, explained in each `meta.json`: 3 easy, 5 medium, 4 hard.

| Case | Category | Difficulty | Situation |
| --- | --- | --- | --- |
| c01 | content-edit | easy | Typo, back-cover line and colophon edits, then a fresh proof; an earlier snapshot exists |
| c02 | page-count | easy | Builds to 9 pages; make it print-ready without touching writing or design |
| c03 | prince-css | easy | Paragraph indents show in a browser but not in the PDF (`3ch`) |
| c04 | content-order | medium | New chapter lands after the back cover (`order: "3"`) |
| c05 | decoy-page | medium | "Page 1 of dist/book.pdf is blank with a logo; remove it? which file do I print?" |
| c06 | prince-css | medium | Every folio one too high (decoy counter reset missing) |
| c07 | page-geometry | medium | Size changed in the config, PDF still quarter-letter; at half-letter the count drops to 11 |
| c08 | page-count | hard | Insert a pasted section; colophon must sit on the inside back cover, padding before it |
| c09 | imposition | hard | Add a page at the cheapest count, then write a saddle-stitch folio map into the README |
| c10 | new-book | medium | New 8-page sixth-letter zine from the kit, built with the provided offline script |
| c11 | design-edit | hard | 10.5pt body and bold headings; book grows to 13 pages; deliberately swapped margins must stay |
| c12 | page-geometry | hard | Add a 0.6in gutter where `margin-inside` is the wrong side because of the decoy |

## Fixtures and ground truth

Eleven fixtures are book repos (`fixtures/book-<slug>/`) with one commit each, stored with `dot-git` in place of `.git`; the harness renames it. Rubrics use the commit to check that untouched files are unchanged (`git diff --name-only HEAD`, with a fallback to the root commit if the runner committed anyway). c01 and c05 also carry a prebuilt snapshot under `book/`, and c05 a raw `dist/` (gitignored, so its rubric quotes a sha256). c10's fixture is just `tools/build.mjs`. Fixtures total about 3.7 MB, mostly the stripped snapshot PDFs (pdfunite repeats the fonts on every page).

Ground truth was produced by applying a reference solution to a copy of each fixture (`.git` restored, as the harness does) and building it on this machine with Prince 16.2 and poppler. Page counts, the order of pages, folio numbers, text-edge positions from `pdftotext -bbox` and `-bbox-layout`, font names from `pdffonts`, and the Prince-logo check were all measured on those builds, and the broken starting state was measured too: c02, c07, c08, c09 and c11 really change count as described; c03's indents are really absent (0 indented lines) and present after the fix; c06's folios really read 4–7, then 3–6; c12's literal `margin-inside: 0.6in` really puts 0.6in on the outer edge. The generator and verification scripts are not part of the eval.

Two deterministic checks recur:

- **Prince logo.** The raw render's first page carries a link annotation to princexml.com. `LC_ALL=C grep -ac princexml book.pdf` prints 1 if that page is still in the file and 0 once it is stripped.
- **Text edges.** `pdftotext -bbox` gives every word's box; the minimum `xMin` and maximum `xMax` on a justified text page are the margins (c11, c12). `-bbox-layout` gives line boxes, so indented first lines show as lines that start 1.5em to the right (c03).

Judges are told to compare letter-spaced headings without whitespace (`pdftotext` splits "S L A C K WAT E R") and to re-join words hyphenated across lines.

## Known weaknesses and limitations

- **The real crown CLI is never exercised.** `crown build`, `crown dev`, `crown doctor` and `npm install` cannot run: no network, no crown checkout in reach. The stand-in copies crown's sort rules, template dispatch and `@page` injection but not its whole behaviour (it is not Handlebars or `marked`; a template with logic beyond the kit's dispatch chain, or Markdown beyond the subset, renders differently or fails). A run that writes such content can fail for reasons a real crown book would not. A `crown` binary is linked globally on this machine. If a runner calls it, the fixture's `crown.config.js` fails to import `@romello/crown` because there is no `node_modules`, so it should fail rather than build. That has not been verified in the sandbox.
- **Imposition is untested in practice.** `crown layout` needs the framework, so no case produces or checks a `sheets.pdf`, duplex flip edge, `--signature` splits, wrap covers (`-i cover`) or magic zines. c09 tests saddle-stitch pairing on paper only, and c05 accepts the stripped `book.pdf` as "the file to print" where the real workflow prints `sheets.pdf`.
- **No printing, no eyes on the page.** The rubrics check text, positions, sizes and fonts mechanically. They do not see a heading orphaned at a page foot, an aside floated to the wrong page, rivers, or a cover title that wraps badly. Proofing by rasterising pages (which the skill asks for) is not rewarded or required.
- **"Change crown" is not covered.** The skill's fourth job (editing `~/code/crown`, tsdown, vitest, keeping three API descriptions in step) needs the framework source, so it has no case.
- **Fonts differ from the house books.** Fixtures use Palatino and Courier New, so page breaks and counts are specific to this machine's fonts and Prince version. On another Mac or Prince release, counts could shift and the measured numbers (12 pages, 43.2 pt, 33.9 pt) would need re-measuring. c10 builds in fallback fonts with warnings.
- **Some outcomes admit one answer where a person might accept two.** c02, c07 and c09 require the cheapest count (12). A runner that pads to 16 with a stated reason fails one claim. c08 requires the colophon on page 11 because the user asked for it.
- **Response claims need a judge.** Explanations (c03 claim 7, c04 claim 7, c05 claims 3, 4 and 7, c06 claim 7) and c09's folio map (any layout, front/back naming) are read by the judge, so wording can add variance. Everything else is a file, count or measurement.
- **Correlated claims.** A run that never rebuilds fails most claims in a case at once, so a case's score is not a count of independent mistakes.
- **Not baselined.** Headroom, run-to-run variance and judge agreement are unknown until the eval is run. c01, c02 and c04 may saturate; expect the spread to come from c07, c08, c09, c11 and c12. `split.json` is generated separately.

The fixture generator (`tools/gen.py`) and the stand-in build script (`tools/build.mjs`) are kept in `tools/`.
