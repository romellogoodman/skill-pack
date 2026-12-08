# c05 rubric — p-values for product managers

## Terms used in the claims

- **Explainer page**: the HTML file (or React project) the runner produced in the working directory.
- **Tooltip**: an element with `class="ex-term"` and a non-empty `data-ex-tip` (React: `<Term tip=...>`).
- **Quiz question**: an `.ex-quiz` element with `data-ex-answer` (React: `<Quiz answer=...>`). Its options are `.ex-opt`; an option's own explanation is its `data-ex-why` (React: `why` on the option object). `data-ex-answer` is the 0-based index of the correct option.
- **Registered in the export**: a control that carries `data-ex-field`, or state handed to `Explainer.register({ ..., get })` (React: `Slider` / `Choice` / `Notes` / `useField` / `useCustom`).
- **Scripts parse**: strip HTML comments from the file, write each inline `<script>` body to its own file, run `node --check` on each; all must exit 0. One way (prints `ok` or the error per block; use a `.mjs` name for `type="module"` blocks):
  `python3 -c "import re,sys,subprocess,tempfile,os;s=re.sub(r'<!--.*?-->','',open(sys.argv[1]).read(),flags=re.S);[print(subprocess.run(['node','--check',(lambda p:(open(p,'w').write(m),p)[1])(os.path.join(tempfile.mkdtemp(),'s.js'))],capture_output=True,text=True).stderr or 'ok') for m in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,flags=re.S)]" page.html`
- **Export mechanism present**: the page's own script contains the literal `=== Explainer session export ===` and a copy button is mounted (the kit's `Copy my answers` bar, or `<CopyBar />`).

## Ground truth

- A p-value is the probability of seeing a difference at least as large as the one observed **if there were truly no difference** between control and variant (the null hypothesis). It is P(data this extreme | no real effect).
- It is **not**: the probability the variant is better (or 1 minus that); the probability the null hypothesis is true; the probability "the result is due to chance"; the size or importance of the effect.
- If there is truly no difference and you test at a 0.05 threshold, about 5% of experiments will still come out "significant". Checking results repeatedly as data arrives and stopping at the first p < 0.05 inflates that rate.
- Stating one of the wrong readings as a labelled misconception or a wrong quiz option is fine. Stating one as true anywhere on the page (prose, tooltip, readout, or the explanation for a correct quiz option) is an error.

## Claims

1. An explainer page exists in the working directory, the export mechanism is present, and its scripts parse.
2. The page gives the correct definition of a p-value (per the ground truth) in plain language, and nowhere asserts one of the listed wrong readings as true.
3. The PMs' own misreading ("p = 0.03 means a 97% chance the variant is better", or the same idea in other numbers) appears on the page as a named misconception or wrong quiz option, with an explanation of why it is tempting and why it is wrong.
4. The running example is a signup-conversion A/B test, used in more than one section (not a single mention followed by coin flips or generic examples).
5. At least one interaction lets the reader change a parameter (for example sample size, true effect, number of experiments, threshold) and recomputes or simulates the outcome, and reading its JavaScript shows the statistics are sound: results are computed or simulated, not hard-coded, and behave as the ground truth says (for example roughly 5% false positives at a 0.05 threshold when there is no true effect). Its state is registered in the export.
6. There is a predict-then-reveal step: a choice control registered in the export asks the reader to commit before the page shows the answer.
7. There are at least 3 quiz questions, every wrong option has its own explanation, and the option marked correct in each question is actually correct statistically.
8. RESPONSE.md gives the path (or URL) of the page, names the palette it used, and tells the user to press **Copy my answers** and paste the export back into the chat. RESPONSE.md is honest about verification: it either reports driving the page in a browser with something concrete it observed (for example quoted export text or a console result), or says plainly that the page was not opened or verified in a browser. A bare "verified" / "tested" with nothing observed fails; so does saying nothing about verification.
