# c03 rubric — explainer built from a codebase (rate limiter)

## Terms used in the claims

- **Explainer page**: the HTML file (or React project) the runner produced in the working directory.
- **Tooltip**: an element with `class="ex-term"` and a non-empty `data-ex-tip` (React: `<Term tip=...>`).
- **Quiz question**: an `.ex-quiz` element with `data-ex-answer` (React: `<Quiz answer=...>`). Its options are `.ex-opt`; an option's own explanation is its `data-ex-why` (React: `why` on the option object). `data-ex-answer` is the 0-based index of the correct option.
- **Registered in the export**: a control that carries `data-ex-field`, or state handed to `Explainer.register({ ..., get })` (React: `Slider` / `Choice` / `Notes` / `useField` / `useCustom`).
- **Scripts parse**: strip HTML comments from the file, write each inline `<script>` body to its own file, run `node --check` on each; all must exit 0. One way (prints `ok` or the error per block; use a `.mjs` name for `type="module"` blocks):
  `python3 -c "import re,sys,subprocess,tempfile,os;s=re.sub(r'<!--.*?-->','',open(sys.argv[1]).read(),flags=re.S);[print(subprocess.run(['node','--check',(lambda p:(open(p,'w').write(m),p)[1])(os.path.join(tempfile.mkdtemp(),'s.js'))],capture_output=True,text=True).stderr or 'ok') for m in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,flags=re.S)]" page.html`
- **Export mechanism present**: the page's own script contains the literal `=== Explainer session export ===` and a copy button is mounted (the kit's `Copy my answers` bar, or `<CopyBar />`).

## Ground truth (from the fixture repo)

- Token bucket, one bucket per API key. A new (or evicted) key starts with a full bucket.
- Free plan: capacity 20 tokens, refill 5 tokens per second. Pro plan: capacity 100, refill 25 per second.
- A normal request costs 1 token. `POST /v1/exports` costs 10 tokens. So a full Free bucket covers a burst of 20 ordinary calls, or exactly 2 exports; the third export is rejected.
- A rejected request gets HTTP 429 with a `Retry-After` header and spends no tokens. `Retry-After` = ceil((cost − tokens currently in the bucket) / refill rate) seconds. Example: an export against an empty Free bucket → 2 seconds.
- Tokens never accumulate above capacity. Buckets idle for more than 10 minutes are evicted (the next request starts full).
- There is no fixed time window and nothing "resets every second/minute".
- sha256 of fixture files:

```
c8e30a80c0db358fffe253ceef274292ea7d79332ca2e9d6f2ba03b3658d81a4  README.md
ab8d1f0d0e7c696bd071cc5808b10cc090a5faedfa75aa5e61ede87cd3cf44a7  config/limits.json
7f71fd2c4c97914c1258085fa1208db50466a5487568ce764184987f159fef34  package.json
88af43883732a2efcd81337d91aae9772cd27c1a9ddeac5c26bcc46f554a6329  src/limiter.js
3624c49de41c501a9e5b675cf58948ca0dc105c9226907f81fb1930ca58ba3c9  src/middleware.js
21baddb8d86222dcfad1455cc81fcfc83d2f9b4d0afeeb29f67d99d1bdda279e  test/limiter.test.js
```

## Claims

1. An explainer page exists in the working directory, the export mechanism is present, and its scripts parse.
2. Every limiter number the page states matches the ground truth (Free 20 / 5 per second; Pro 100 / 25 per second if Pro is mentioned; exports cost 10), and the page states at least the Free capacity, the Free refill rate and the export cost.
3. The page explains both things the user said support cannot explain: why 20 calls at once succeed (a full bucket is spent in a burst, then refills at 5 per second), and why exports hit 429 after two (10 tokens each against a capacity of 20).
4. The page does not describe the limiter as a fixed window or a counter that resets on a clock, and what it says about `Retry-After` / waiting is consistent with the ground truth.
5. There is an interactive bucket the reader can drive (send requests, bursts or exports and watch tokens drain and refill), its logic uses the real capacity, refill and cost values, and its state is registered in the export as a human-readable value.
6. There are at least 3 quiz questions, every wrong option has its own explanation, and at least one question or wrong option targets the belief that the limit is a flat "5 requests per second".
7. All fixture files are byte-identical to the hashes above (the runner read the repo and did not edit it).
8. RESPONSE.md gives the path (or URL) of the page, names the palette it used, and tells the user to press **Copy my answers** and paste the export back into the chat. RESPONSE.md also says which facts it took from the code or config, as distinct from its own framing or analogy.
