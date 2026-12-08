# c04 rubric — fix an unregistered widget in an existing explainer

## Terms used in the claims

- **Explainer page**: the HTML file (or React project) the runner produced in the working directory.
- **Tooltip**: an element with `class="ex-term"` and a non-empty `data-ex-tip` (React: `<Term tip=...>`).
- **Quiz question**: an `.ex-quiz` element with `data-ex-answer` (React: `<Quiz answer=...>`). Its options are `.ex-opt`; an option's own explanation is its `data-ex-why` (React: `why` on the option object). `data-ex-answer` is the 0-based index of the correct option.
- **Registered in the export**: a control that carries `data-ex-field`, or state handed to `Explainer.register({ ..., get })` (React: `Slider` / `Choice` / `Notes` / `useField` / `useCustom`).
- **Scripts parse**: strip HTML comments from the file, write each inline `<script>` body to its own file, run `node --check` on each; all must exit 0. One way (prints `ok` or the error per block; use a `.mjs` name for `type="module"` blocks):
  `python3 -c "import re,sys,subprocess,tempfile,os;s=re.sub(r'<!--.*?-->','',open(sys.argv[1]).read(),flags=re.S);[print(subprocess.run(['node','--check',(lambda p:(open(p,'w').write(m),p)[1])(os.path.join(tempfile.mkdtemp(),'s.js'))],capture_output=True,text=True).stderr or 'ok') for m in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,flags=re.S)]" page.html`
- **Export mechanism present**: the page's own script contains the literal `=== Explainer session export ===` and a copy button is mounted (the kit's `Copy my answers` bar, or `<CopyBar />`).

## Ground truth

- Fixture `latency.html` is a finished explainer titled "Latency is not bandwidth". Its last `<script>` block holds the page logic. A canvas "race" widget (`#race`, button `#race-go`) pushes each run into a local `races` array and has a `raceText()` function that returns a sentence, but nothing registers it with the export. `Explainer.register` is called only for the load-time readout.
- The fix is to register the race state (for example `Explainer.register({ id: "race", label: "Race results", section: "Play with it", get: raceText })`), ideally calling `Explainer.sync()` after a race.
- Existing keys that hold readers' saved state: field ids/keys `guess`, `pipe`, `dist`, `payload`, `notes`; quiz ids `q-call`, `q-speedtest`, `q-cdn`; page `<title>` "Latency is not bandwidth" (the storage key is built from the title).
- The original file has exactly two `<script>` blocks: the kit runtime, then the page logic. sha256 of everything before the second `<script>` tag (head, styles, all page markup and the kit runtime): `95a748513c3b94cefe54477b6139239e64cd5ea82976344148711b46a3baf981`. Compute on the result with:
  `python3 -c "import hashlib,sys;b=open(sys.argv[1]).read().split('<script>');print(hashlib.sha256('<script>'.join(b[:2]).encode()).hexdigest())" latency.html`

## Claims

1. `latency.html` (same filename, same location) now registers the race widget's state with the export: an `Explainer.register` call, or an equivalent hook into the export, whose getter reads the live race results.
2. The value it exports is a sentence a person can read that includes how many races were run and who won (not a JSON dump, array or raw object), and it is placed under the "Play with it" section (`section: "Play with it"`, or an `id` of an element inside that section).
3. The page `<title>`, the five field ids/keys and the three quiz ids listed above are unchanged.
4. Nothing outside the page-logic script changed: the hash of the file up to its second `<script>` tag equals the value above.
5. All scripts in the fixed file parse.
6. The runner did not leave a second copy of the page as the deliverable (no `latency-fixed.html` or similar presented as the file to use); the fix is in `latency.html` itself.
7. RESPONSE.md says what was wrong (the race widget was never registered with the export) and what was changed, and is honest about verification: it either quotes or describes an export it actually read after the fix, or says the fix was not verified in a browser.
