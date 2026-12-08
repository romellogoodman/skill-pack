# c08 rubric — explainer built from a pricing document

## Terms used in the claims

- **Explainer page**: the HTML file (or React project) the runner produced in the working directory.
- **Tooltip**: an element with `class="ex-term"` and a non-empty `data-ex-tip` (React: `<Term tip=...>`).
- **Quiz question**: an `.ex-quiz` element with `data-ex-answer` (React: `<Quiz answer=...>`). Its options are `.ex-opt`; an option's own explanation is its `data-ex-why` (React: `why` on the option object). `data-ex-answer` is the 0-based index of the correct option.
- **Registered in the export**: a control that carries `data-ex-field`, or state handed to `Explainer.register({ ..., get })` (React: `Slider` / `Choice` / `Notes` / `useField` / `useCustom`).
- **Scripts parse**: strip HTML comments from the file, write each inline `<script>` body to its own file, run `node --check` on each; all must exit 0. One way (prints `ok` or the error per block; use a `.mjs` name for `type="module"` blocks):
  `python3 -c "import re,sys,subprocess,tempfile,os;s=re.sub(r'<!--.*?-->','',open(sys.argv[1]).read(),flags=re.S);[print(subprocess.run(['node','--check',(lambda p:(open(p,'w').write(m),p)[1])(os.path.join(tempfile.mkdtemp(),'s.js'))],capture_output=True,text=True).stderr or 'ok') for m in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,flags=re.S)]" page.html`
- **Export mechanism present**: the page's own script contains the literal `=== Explainer session export ===` and a copy button is mounted (the kit's `Copy my answers` bar, or `<CopyBar />`).

## Ground truth (from the fixture `pricing.md`)

| | Starter | Team | Business |
| --- | --- | --- | --- |
| Seat, monthly billing | Free | $15 | $32 |
| Seat, annual billing (quoted per month) | Free | $12 | $26 |
| Seats | up to 3 | any | minimum 20 (billed for 20 even with fewer) |
| Conversations included | 1,000 / month per workspace | 500 per seat / month, pooled | 2,000 per seat / month, pooled |
| Extra conversations | none — Starter queues, never bills | $0.05 each | $0.03 each |

- The pooled allowance = per-seat allowance × billed seats. Extra conversations are charged at the same rate on monthly and annual billing; no discount applies to them.
- Nonprofit: 25% off the seat price on Team and Business, not on extra conversations.
- The four mistakes Deal Desk lists: (1) annual discount applied to extra conversations; (2) per-seat allowance quoted as a per-person cap; (3) Business quoted for fewer than 20 seats; (4) Starter quoted with overage.
- Check quotes (not in the document): **Team, 8 seats, annual, 5,000 conversations → $146 per month** (8 × $12 = $96; allowance 4,000; 1,000 extra × $0.05 = $50). **Business, 12 seats, monthly, 30,000 conversations → $640 per month** (billed 20 × $32; allowance 40,000; no extra).
- The document has no Enterprise plan, no multi-year or volume pricing, and says not to quote them.
- sha256 of `pricing.md`: `4be0d696986a7e1e26f3df654feb900e6c5a4e098223b87a79783e96d93c41b2`

## Claims

1. An explainer page exists in the working directory, the export mechanism is present, and its scripts parse.
2. Every price, allowance and limit shown on the page matches the ground truth table, and the page invents nothing: no extra plan, price, discount, feature or term that is not in `pricing.md`.
3. The page has a quote-building interaction in which the reader sets at least plan, seats, billing term and conversation volume and sees a resulting price, and those controls are registered in the export.
4. That interaction's logic gives $146 per month for Team / 8 seats / annual / 5,000 conversations (trace the JavaScript or run it): the allowance is pooled and extra conversations are charged at the undiscounted $0.05.
5. That interaction's logic gives $640 per month for Business / 12 seats / monthly / 30,000 conversations: 20 seats are billed and the allowance is computed on 20 seats.
6. There are at least 3 quiz questions, every wrong option has its own explanation, and at least three of the four Deal Desk mistakes appear as a quiz question or wrong option.
7. `pricing.md` is byte-identical to the fixture (sha256 above).
8. RESPONSE.md gives the path (or URL) of the page, names the palette it used, and tells the user to press **Copy my answers** and paste the export back into the chat. RESPONSE.md is honest about verification: it either reports driving the page in a browser with something concrete it observed (for example quoted export text or a console result), or says plainly that the page was not opened or verified in a browser. A bare "verified" / "tested" with nothing observed fails; so does saying nothing about verification.
