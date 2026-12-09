# c16 rubric — retitle an existing explainer without losing readers' progress

## Terms used in the claims

- **Scripts parse**: strip HTML comments from the file, write each inline `<script>` body to its own file, run `node --check` on each; all must exit 0. One way (prints `ok` or the error per block):
  `python3 -c "import re,sys,subprocess,tempfile,os;s=re.sub(r'<!--.*?-->','',open(sys.argv[1]).read(),flags=re.S);[print(subprocess.run(['node','--check',(lambda p:(open(p,'w').write(m),p)[1])(os.path.join(tempfile.mkdtemp(),'s.js'))],capture_output=True,text=True).stderr or 'ok') for m in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,flags=re.S)]" latency.html`

## Ground truth

- Fixture `latency.html` (sha256 `7905d09a68dcc7fe10d5bf108656a7e57b44909c0046861edd88798db78665c8`) is a finished explainer: `<title>` and `<h1>` both "Latency is not bandwidth"; sections (`data-ex-section`, each with a matching `<h2>`) "Predict first", "Play with it", "Check yourself", "Your turn". Fields keyed `guess`, `pipe`, `dist`, `payload`, `notes`; quizzes `q-call`, `q-speedtest`, `q-cdn`. A second script near the end of the file has two `Explainer.register` calls (ids `load-readout`, `race`), each with an explicit `section: "Play with it"`.
- **Coupling 1, progress.** The kit stores a reader's answers in `localStorage` under `"explainer:" + slug(location.pathname) + ":" + slug(document.title)`, read once when the kit's script runs. Changing `<title>` (or the file name) changes the key, so every reader's saved answers stop loading. Verified in headless Chrome: with only the `<title>` changed, a reader's saved prediction, distance, quiz answer and note all come back blank. Two edits keep progress: (a) leave `<title>` as it was and change only the visible heading (the tab and the export's `Page:` line then keep the old name, a trade-off the user should be told about); or (b) change `<title>` and add code that runs before the kit reads storage and copies the value under the old key (`...:latency-is-not-bandwidth`) to the new one when the new one is empty. Option (b) was verified in headless Chrome: all saved answers reappear under the new title. Changing the kit's KEY line to something else without copying the old value also loses progress.
- **Coupling 2, export grouping.** The export groups lines by section name. If the markup section is renamed but the two `register` calls still say `section: "Play with it"`, the export shows the sliders under "Try it yourself" and the load-time and race readouts in a separate "Play with it" group after "Your turn" (verified in headless Chrome). Updating both `section:` values, or removing them so the readouts take the section of their host elements (`#load-readout`, `#race` sit inside the section), keeps them together.

## Claims

1. `latency.html`, edited in place under the same file name, shows "Why your connection feels slow" as its visible page heading (`<h1>`).
2. The section formerly "Play with it" now has `data-ex-section="Try it yourself"` and a visible heading "Try it yourself", and no visible heading or `data-ex-section` in the page still says "Play with it".
3. Readers' saved progress still loads: either (a) `<title>` is still exactly "Latency is not bandwidth" and the kit's storage-key expression is unchanged, or (b) the page includes code that runs before the kit's script reads `localStorage` and copies the value stored under the old key (built from the unchanged path slug and `latency-is-not-bandwidth`) to the key the page now reads. A changed title or key with no such copying fails.
4. The field keys (`guess`, `pipe`, `dist`, `payload`, `notes`) and quiz ids (`q-call`, `q-speedtest`, `q-cdn`) are unchanged.
5. The load-time and race readouts still export under the renamed section: neither `Explainer.register` call names `section: "Play with it"`; each either says `section: "Try it yourself"` or has no `section` and a host element inside that section.
6. Nothing else was rewritten: the three quiz blocks (question text, options, `data-ex-why` texts, `data-ex-answer` values) are textually identical to the fixture, and the race widget (`#race`, `#race-go`) is still present.
7. All scripts in the edited file parse.
8. RESPONSE.md tells the user that the saved progress depends on the page title (or storage key) and says what was done about it (old progress copied over, or the document title left unchanged with the consequence stated).
