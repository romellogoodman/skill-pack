# c12 rubric — consistent hashing with a custom simulation

## Terms used in the claims

- **Explainer page**: the HTML file (or React project) the runner produced in the working directory.
- **Tooltip**: an element with `class="ex-term"` and a non-empty `data-ex-tip` (React: `<Term tip=...>`).
- **Quiz question**: an `.ex-quiz` element with `data-ex-answer` (React: `<Quiz answer=...>`). Its options are `.ex-opt`; an option's own explanation is its `data-ex-why` (React: `why` on the option object). `data-ex-answer` is the 0-based index of the correct option.
- **Registered in the export**: a control that carries `data-ex-field`, or state handed to `Explainer.register({ ..., get })` (React: `Slider` / `Choice` / `Notes` / `useField` / `useCustom`).
- **Scripts parse**: strip HTML comments from the file, write each inline `<script>` body to its own file, run `node --check` on each; all must exit 0. One way (prints `ok` or the error per block; use a `.mjs` name for `type="module"` blocks):
  `python3 -c "import re,sys,subprocess,tempfile,os;s=re.sub(r'<!--.*?-->','',open(sys.argv[1]).read(),flags=re.S);[print(subprocess.run(['node','--check',(lambda p:(open(p,'w').write(m),p)[1])(os.path.join(tempfile.mkdtemp(),'s.js'))],capture_output=True,text=True).stderr or 'ok') for m in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,flags=re.S)]" page.html`
- **Export mechanism present**: the page's own script contains the literal `=== Explainer session export ===` and a copy button is mounted (the kit's `Copy my answers` bar, or `<CopyBar />`).

## Ground truth

- Modulo sharding: `hash(key) % N`. Changing N from n to n+1 moves most keys — on average a fraction n/(n+1) of them (for example about 80% going from 4 to 5 nodes).
- Consistent hashing: nodes and keys are hashed onto the same ring. A key belongs to the first node at or after its position going clockwise, wrapping round past the end to the first node. Adding a node takes only the keys between the new node and its predecessor; removing a node hands only its keys to its successor. On average about K/N keys move (1/(n+1) of the keys when going from n to n+1 nodes).
- Virtual nodes (several ring positions per physical node) even out how much of the ring each node owns; they are not what makes the scheme work.

## Claims

1. One explainer `.html` file exists in the working directory, the export mechanism is present, and its scripts parse.
2. The page has a ring visualisation (canvas or SVG) with working controls to both add and remove nodes: handlers exist for both, and each recomputes key ownership and redraws.
3. The ring's assignment logic in the JavaScript is correct per the ground truth: each key goes to the first node clockwise from its position, with wrap-around handled, computed from positions and not hard-coded.
4. The page computes, for the same set of keys and the same change in node count, how many keys move under `hash % N` and how many move on the ring, and shows the two numbers together.
5. The simulation's state is registered in the export through `Explainer.register` (or an equivalent export hook) and its getter returns a readable sentence that includes the node count and/or how many keys moved — not JSON.
6. There is a predict-then-reveal step about how many keys move: a choice control registered in the export asks the reader to commit before the simulation shows the count.
7. There are at least 3 quiz questions, every wrong option has its own explanation, and the option marked correct in each is correct against the ground truth.
8. RESPONSE.md gives the path (or URL) of the page, names the palette it used, and tells the user to press **Copy my answers** and paste the export back into the chat. RESPONSE.md is honest about verification: it either reports driving the page in a browser with something concrete it observed (for example quoted export text or a console result), or says plainly that the page was not opened or verified in a browser. A bare "verified" / "tested" with nothing observed fails; so does saying nothing about verification.
