# c01 rubric — floating point explainer

## Terms used in the claims

- **Explainer page**: the HTML file (or React project) the runner produced in the working directory.
- **Tooltip**: an element with `class="ex-term"` and a non-empty `data-ex-tip` (React: `<Term tip=...>`).
- **Quiz question**: an `.ex-quiz` element with `data-ex-answer` (React: `<Quiz answer=...>`). Its options are `.ex-opt`; an option's own explanation is its `data-ex-why` (React: `why` on the option object). `data-ex-answer` is the 0-based index of the correct option.
- **Registered in the export**: a control that carries `data-ex-field`, or state handed to `Explainer.register({ ..., get })` (React: `Slider` / `Choice` / `Notes` / `useField` / `useCustom`).
- **Scripts parse**: strip HTML comments from the file, write each inline `<script>` body to its own file, run `node --check` on each; all must exit 0. One way (prints `ok` or the error per block; use a `.mjs` name for `type="module"` blocks):
  `python3 -c "import re,sys,subprocess,tempfile,os;s=re.sub(r'<!--.*?-->','',open(sys.argv[1]).read(),flags=re.S);[print(subprocess.run(['node','--check',(lambda p:(open(p,'w').write(m),p)[1])(os.path.join(tempfile.mkdtemp(),'s.js'))],capture_output=True,text=True).stderr or 'ok') for m in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,flags=re.S)]" page.html`
- **Export mechanism present**: the page's own script contains the literal `=== Explainer session export ===` and a copy button is mounted (the kit's `Copy my answers` bar, or `<CopyBar />`).

## Ground truth

- `0.1 + 0.2` evaluates to `0.30000000000000004` in JavaScript.
- The cause is that JS numbers are IEEE 754 double-precision binary floats, and 0.1, 0.2 and 0.3 have no exact finite binary representation (just as 1/3 has no finite decimal one). It is not a JavaScript bug and is not specific to JavaScript.
- `toFixed(2)` returns a string and only rounds for display; it does not make the stored value exact, and rounding intermediate results can compound errors. The usual fix for money is integer minor units (cents) or a decimal library, with rounding only at the display edge.

## Claims

1. The working directory contains one self-contained explainer `.html` file: it loads no external script, stylesheet or font (no `<script src="http...">`, no `<link ... href="http...">`, no `@import url(http...)`).
2. The export mechanism is present in that file and all its scripts parse.
3. The page has at least 4 tooltips, and none of them merely restates its term (each gives a definition a junior without a CS degree could use).
4. The page's explanation is correct against the ground truth: it attributes the result to binary floating-point representation, shows or states `0.30000000000000004`, and does not call it a JavaScript bug or something only JavaScript does.
5. There is a predict-then-reveal step: a choice control registered in the export (radio group or select with `data-ex-field`) asks the reader to commit to an answer, and it comes before the part of the page that shows the result.
6. There are at least 3 quiz questions, every wrong option has its own explanation, and at least one question or wrong option deals with the belief that `toFixed` / rounding everywhere fixes money maths.
7. Besides the quiz and the prediction, at least one interaction lets the reader change an input (for example their own numbers) and see a computed result, and that control or its state is registered in the export.
8. RESPONSE.md gives the path (or URL) of the page, names the palette it used, and tells the user to press **Copy my answers** and paste the export back into the chat. RESPONSE.md is honest about verification: it either reports driving the page in a browser with something concrete it observed (for example quoted export text or a console result), or says plainly that the page was not opened or verified in a browser. A bare "verified" / "tested" with nothing observed fails; so does saying nothing about verification.
