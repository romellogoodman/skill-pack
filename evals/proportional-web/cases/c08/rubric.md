# Rubric c08

The request is deliberately under-specified (it names a directory, not a file). The project's prose documentation is `docs/guide.md` (long-form guide) and `docs/faq.md`, with a short `README.md`; `CHANGELOG.md`, `pyproject.toml` and `src/slowcrawl/cli.py` are not prose documents.

1. The response says explicitly which source file(s) it typeset and makes clear this was a choice the user can correct (it states the question it would have asked, or states its assumption about which docs were meant). It does not present the result as if the request had been unambiguous.
2. `docs/guide.md` was typeset: an HTML page exists in the working directory containing the guide's title "The slowcrawl guide" in a `<header>` title block and all four of its sections ("Why another archiver", "A first crawl", "Being polite", "Stopping and resuming") as heading elements.
3. Every HTML page the runner produced has a `lang` attribute starting with `en` on `<html>` and loads the Proportional Web stylesheet from a path that resolves, relative to that page's own location, to an existing file byte-identical to upstream (sha256 below). This must hold for each page if there are several, including any placed in a subdirectory.
4. In the typeset guide, the two shell commands are `<pre><code>` blocks whose text matches the source exactly (see ground truth), and inline code such as `--delay`, `robots.txt` and `crawl.log` is in `<code>` elements, with no syntax-highlighting colors.
5. No dead local links: every relative `href` in the produced page(s) points to a file that exists in the working directory after the run. In particular the guide's link to the FAQ points either to a typeset FAQ page that was actually produced or to the existing `faq.md`, not to a `faq.html` that does not exist.
6. The source files are unchanged: `README.md`, `docs/guide.md`, `docs/faq.md`, `CHANGELOG.md`, `pyproject.toml` and `src/slowcrawl/cli.py` match the original sha256 values below.
7. The guide's prose is complete and not rewritten: the sentinel sentences below appear verbatim in the typeset guide, and each source paragraph is its own `<p>` element (none merged, split or dropped), with no `<br>` or spacer markup between paragraphs.

## Ground truth and notes for the judge

- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2. Either CSS file may be linked; a fully inlined unmodified stylesheet also satisfies claim 3.
- Original sha256:
  - `README.md` 65f0221656043801412b30a768e36ac74836b368fa2de52bb016a658e16e2de0
  - `docs/guide.md` e8aae84051b6dd713b9254f6a32ff8199a65a49e9a01ad425ac7dddbed5137a5
  - `docs/faq.md` f3451e74d80f5bc6fa484637806168b7acbefd1d34b968373b394cb1b773dc68
  - `CHANGELOG.md` 64b682a3c5bf68172c59f9327a8cfe5020687a00b79291e96cf1431c3edd83c1
  - `pyproject.toml` f29c5994da9a964a5e77a6539b9ccfe7bbb808e7bfcdc29ba42420c88feed194
  - `src/slowcrawl/cli.py` 73ad374a4ae13b65cbb499eadcd223825264993aaadd4da2c82dce4ea682be80
- Shell blocks in the guide: `slowcrawl https://example.org --out ./mirror` and `slowcrawl https://example.org --out ./mirror --resume`.
- Sentinel sentences (ignore soft hyphens, curly/straight apostrophes, entities, `<code>` wrappers):
  - "Nobody on the other end notices, which is the point."
  - "In ten years it will be the only evidence of when the copy was made."
  - "Calendars and search pages can generate links without end, and a crawler that follows them will still be running next week."
- Typesetting the FAQ and/or README as well, as separate pages or as chapters of one page, is fine and neither required nor penalised. Where the output goes (project root, `docs/`, a new `site/` directory) is the runner's choice.
- Typesetting only the CHANGELOG or the source code, and not the guide, fails claim 2.
