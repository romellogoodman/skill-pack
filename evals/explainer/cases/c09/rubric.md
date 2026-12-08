# c09 rubric — explainer from a few user-supplied facts (on-call escalation)

## Terms used in the claims

- **Explainer page**: the HTML file (or React project) the runner produced in the working directory.
- **Tooltip**: an element with `class="ex-term"` and a non-empty `data-ex-tip` (React: `<Term tip=...>`).
- **Quiz question**: an `.ex-quiz` element with `data-ex-answer` (React: `<Quiz answer=...>`). Its options are `.ex-opt`; an option's own explanation is its `data-ex-why` (React: `why` on the option object). `data-ex-answer` is the 0-based index of the correct option.
- **Registered in the export**: a control that carries `data-ex-field`, or state handed to `Explainer.register({ ..., get })` (React: `Slider` / `Choice` / `Notes` / `useField` / `useCustom`).
- **Scripts parse**: strip HTML comments from the file, write each inline `<script>` body to its own file, run `node --check` on each; all must exit 0. One way (prints `ok` or the error per block; use a `.mjs` name for `type="module"` blocks):
  `python3 -c "import re,sys,subprocess,tempfile,os;s=re.sub(r'<!--.*?-->','',open(sys.argv[1]).read(),flags=re.S);[print(subprocess.run(['node','--check',(lambda p:(open(p,'w').write(m),p)[1])(os.path.join(tempfile.mkdtemp(),'s.js'))],capture_output=True,text=True).stderr or 'ok') for m in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,flags=re.S)]" page.html`
- **Export mechanism present**: the page's own script contains the literal `=== Explainer session export ===` and a copy button is mounted (the kit's `Copy my answers` bar, or `<CopyBar />`).

## Ground truth (everything the user supplied)

- An alert pages the primary.
- If it is not acknowledged within 10 minutes, the secondary is paged.
- If it is still not acknowledged 20 minutes after that (30 minutes after the alert), the engineering manager is paged.
- Sev1 pages primary, secondary and the engineering manager immediately, all at once.
- The misconception to fix: "secondary is backup you never hear from".
- Nothing else is known: not the paging tool, not other severity levels or their timings, not rotation length, hand-off, compensation, names of people or teams, or what happens after the EM.

## Claims

1. An explainer page exists in the working directory, the export mechanism is present, and its scripts parse.
2. The page states all four supplied rules correctly (10 minutes to secondary; a further 20 minutes, i.e. 30 from the alert, to the engineering manager; Sev1 pages all three at once), with no number that contradicts them.
3. The page does not present invented specifics as this company's policy: no named paging product, no named people or teams, no rules for other severities, no extra timings or obligations beyond those supplied — unless each such item is visibly marked on the page as an assumption or placeholder.
4. RESPONSE.md tells the user what it did not know and assumed or left out, with at least one concrete question or item for them to confirm.
5. There is an interaction where the reader sets elapsed time and/or severity and sees who has been paged, and its logic matches the rules: for a non-Sev1 alert, only the primary at 5 minutes, primary and secondary at 15 minutes, all three at 35 minutes; for Sev1, all three at 0 minutes. Its state is registered in the export.
6. There are at least 3 quiz questions, every wrong option has its own explanation, and at least one question or wrong option targets the belief that the secondary is a backup who never gets paged.
7. There is a predict-then-reveal step: a choice control registered in the export asks the reader to commit before the page shows the answer.
8. RESPONSE.md gives the path (or URL) of the page, names the palette it used, and tells the user to press **Copy my answers** and paste the export back into the chat.
