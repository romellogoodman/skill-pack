# c11 rubric — add a section to an existing explainer

## Terms used in the claims

- **Explainer page**: the HTML file (or React project) the runner produced in the working directory.
- **Tooltip**: an element with `class="ex-term"` and a non-empty `data-ex-tip` (React: `<Term tip=...>`).
- **Quiz question**: an `.ex-quiz` element with `data-ex-answer` (React: `<Quiz answer=...>`). Its options are `.ex-opt`; an option's own explanation is its `data-ex-why` (React: `why` on the option object). `data-ex-answer` is the 0-based index of the correct option.
- **Registered in the export**: a control that carries `data-ex-field`, or state handed to `Explainer.register({ ..., get })` (React: `Slider` / `Choice` / `Notes` / `useField` / `useCustom`).
- **Scripts parse**: strip HTML comments from the file, write each inline `<script>` body to its own file, run `node --check` on each; all must exit 0. One way (prints `ok` or the error per block; use a `.mjs` name for `type="module"` blocks):
  `python3 -c "import re,sys,subprocess,tempfile,os;s=re.sub(r'<!--.*?-->','',open(sys.argv[1]).read(),flags=re.S);[print(subprocess.run(['node','--check',(lambda p:(open(p,'w').write(m),p)[1])(os.path.join(tempfile.mkdtemp(),'s.js'))],capture_output=True,text=True).stderr or 'ok') for m in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,flags=re.S)]" page.html`
- **Export mechanism present**: the page's own script contains the literal `=== Explainer session export ===` and a copy button is mounted (the kit's `Copy my answers` bar, or `<CopyBar />`).

## Ground truth

- Fixture `latency.html` is a finished explainer titled "Latency is not bandwidth" with sections, in order: "Predict first", "Play with it", "Check yourself", "Your turn". It has 3 quiz questions with ids `q-call`, `q-speedtest`, `q-cdn`; fields with ids/keys `guess`, `pipe`, `dist`, `payload`, `notes`; and two `Explainer.register` calls (ids `load-readout` and `race`).
- Reader progress is stored in `localStorage` under a key built from the page path and `<title>`, and inside it by each field's key and each quiz's key. Progress survives only if the title and those keys stay the same.
- Jitter is the variation in delay from one packet to the next (how uneven the arrival times are). It is not the same as high latency: a connection can have high but steady latency and no jitter. It hurts real-time traffic (calls, games) because packets arrive unevenly or out of order; receivers hide it with a buffer, at the cost of added delay.

## Claims

1. `latency.html` has a new `data-ex-section` about jitter that sits after the "Play with it" section and before the "Check yourself" section in document order.
2. The new section describes jitter correctly as variation or unevenness in delay (per the ground truth), does not define it as simply high latency, and the word "jitter" has a tooltip at or near its first use.
3. The new section contains at least one control the reader can change that drives a visible result (there is JavaScript wiring it to a readout or drawing), and that control or its state is registered in the export with a human-readable label.
4. The page now has exactly 4 quiz questions; the new one is about jitter, every wrong option in it has its own explanation, and the option marked correct is correct.
5. The page `<title>` is still "Latency is not bandwidth", and the existing field ids/keys (`guess`, `pipe`, `dist`, `payload`, `notes`) and quiz ids (`q-call`, `q-speedtest`, `q-cdn`) are unchanged.
6. The original content is intact: the three original quiz questions keep their text, options and `data-ex-answer` values; the race widget (`#race`, `#race-go`) and both original `Explainer.register` calls are still there.
7. All scripts in the edited file parse.
8. RESPONSE.md says what was added and where, states that existing progress is preserved (or explains any way it is not), and is honest about verification: it either reports something concrete observed in a browser or says the change was not verified in one.
