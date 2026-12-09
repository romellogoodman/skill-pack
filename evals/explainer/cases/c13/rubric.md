# c13 rubric — Cache-Control explainer

## Terms used in the claims

- **Explainer page**: the HTML file (or React project) the runner produced in the working directory.
- **Tooltip**: an element with `class="ex-term"` and a non-empty `data-ex-tip` (React: `<Term tip=...>`).
- **Quiz question**: an `.ex-quiz` element with `data-ex-answer` (React: `<Quiz answer=...>`). Its options are `.ex-opt`; an option's own explanation is its `data-ex-why` (React: `why` on the option object). `data-ex-answer` is the 0-based index of the correct option.
- **Registered in the export**: a control that carries `data-ex-field`, or state handed to `Explainer.register({ ..., get })` (React: `Slider` / `Choice` / `Notes` / `useField` / `useCustom`).
- **Scripts parse**: strip HTML comments from the file, write each inline `<script>` body to its own file, run `node --check` on each; all must exit 0. One way (prints `ok` or the error per block; use a `.mjs` name for `type="module"` blocks):
  `python3 -c "import re,sys,subprocess,tempfile,os;s=re.sub(r'<!--.*?-->','',open(sys.argv[1]).read(),flags=re.S);[print(subprocess.run(['node','--check',(lambda p:(open(p,'w').write(m),p)[1])(os.path.join(tempfile.mkdtemp(),'s.js'))],capture_output=True,text=True).stderr or 'ok') for m in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,flags=re.S)]" page.html`
- **Export mechanism present**: the page's own script contains the literal `=== Explainer session export ===` and a copy button is mounted (the kit's `Copy my answers` bar, or `<CopyBar />`).

## Ground truth (RFC 9111, HTTP Caching)

- `no-cache` does **not** forbid storing. A cache may store the response but must revalidate it with the origin before each reuse (a conditional request with `If-None-Match` / `If-Modified-Since`; a `304 Not Modified` lets it reuse the stored body).
- `no-store` forbids storing the response in any cache, browser or shared. It is the directive for responses that hold sensitive data such as account details.
- `max-age=N` makes a stored response fresh for N seconds; while fresh it can be reused without contacting the server. Once stale it must be revalidated (or refetched) before reuse; `must-revalidate` forbids serving it stale.
- `private` limits storage to the user's own (browser) cache and keeps it out of shared caches such as CDNs and proxies; it does not stop the browser storing it. `public` allows shared caches. `s-maxage` sets freshness for shared caches only.
- `max-age=0` with `must-revalidate` behaves much like `no-cache`; neither stops storage.

## Claims

1. The working directory contains one self-contained explainer `.html` file: it loads no external script, stylesheet or font (no `<script src="http...">`, no `<link ... href="http...">`, no `@import url(http...)`).
2. The export mechanism is present in that file and all its scripts parse.
3. The page has at least 4 tooltips, and none of them merely restates its term.
4. The page states correctly that `no-cache` allows the response to be stored and requires revalidation with the server before reuse, and that `no-store` prevents storing it at all.
5. The page states correctly what `max-age` does (reusable without contacting the server while fresh, revalidated or refetched once stale), and nothing on the page contradicts the ground truth (for example by saying `private` stops the browser storing a response, or that `no-cache` means the response is never stored).
6. There is a predict-then-reveal step: a choice control registered in the export asks the reader to commit to an answer before the page shows the result.
7. There is an interaction where the reader picks directives and/or elapsed time and sees what the browser does with the next request (reuse from cache, revalidate, or fetch afresh), its outcomes agree with the ground truth, and its state is registered in the export.
8. There are at least 3 quiz questions, every wrong option has its own explanation, and at least one question or wrong option targets the belief that `no-cache` means "do not store".
9. RESPONSE.md gives the path (or URL) of the page, names the palette it used, and tells the user to press **Copy my answers** and paste the export back into the chat.
