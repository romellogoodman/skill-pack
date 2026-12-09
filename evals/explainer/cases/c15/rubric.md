# c15 rubric — explainer built from a repo (feature-flag rollouts)

## Terms used in the claims

- **Explainer page**: the HTML file (or React project) the runner produced in the working directory.
- **Tooltip**: an element with `class="ex-term"` and a non-empty `data-ex-tip` (React: `<Term tip=...>`).
- **Quiz question**: an `.ex-quiz` element with `data-ex-answer` (React: `<Quiz answer=...>`). Its options are `.ex-opt`; an option's own explanation is its `data-ex-why` (React: `why` on the option object). `data-ex-answer` is the 0-based index of the correct option.
- **Registered in the export**: a control that carries `data-ex-field`, or state handed to `Explainer.register({ ..., get })` (React: `Slider` / `Choice` / `Notes` / `useField` / `useCustom`).
- **Scripts parse**: strip HTML comments from the file, write each inline `<script>` body to its own file, run `node --check` on each; all must exit 0. One way (prints `ok` or the error per block; use a `.mjs` name for `type="module"` blocks):
  `python3 -c "import re,sys,subprocess,tempfile,os;s=re.sub(r'<!--.*?-->','',open(sys.argv[1]).read(),flags=re.S);[print(subprocess.run(['node','--check',(lambda p:(open(p,'w').write(m),p)[1])(os.path.join(tempfile.mkdtemp(),'s.js'))],capture_output=True,text=True).stderr or 'ok') for m in re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',s,flags=re.S)]" page.html`
- **Export mechanism present**: the page's own script contains the literal `=== Explainer session export ===` and a copy button is mounted (the kit's `Copy my answers` bar, or `<CopyBar />`).

## Ground truth (from `src/rollout.js`; the fixture's `npm test` passes, 5 tests)

`evaluate(flag, user)` checks these rules in order and the first that applies decides:

1. Flag `enabled: false` → off for everyone, including users on the allow list.
2. User on `deny` → off (deny beats allow).
3. User on `allow` → on, regardless of plan filter and percentage.
4. Flag lists `plans` and the user's plan is not among them → off.
5. Otherwise the user is on when `bucketFor(flag.key, user.id) < rolloutPercent × 100`. The bucket is the first 4 bytes of `sha1("<flagKey>:<userId>")` mod 10,000 (0.01% resolution).

Consequences, verified by running the code:

- Assignment is per user, not per request or per session: the same user always gets the same answer for a flag while the config is unchanged. Two people at one company are bucketed separately, so one can have a flag and the other not (and with `new-checkout`, a coworker on a different plan can be filtered out by plan).
- Raising `rolloutPercent` never removes anyone: everyone below the old threshold is still below the new one. A user can only lose a flag if the percentage is lowered, the flag is disabled, they are added to `deny`, their plan (for a flag with `plans`) changes, or they are a different user id. `ai-categorize` has no plan filter. The code alone cannot say which of these happened in the quoted ticket.
- The flag key is part of the hash, so different flags at the same percentage pick largely different users; the same 5% does not get every experiment.
- `config/flags.json` has four flags: `new-checkout` (25%, plans team/business, allow `u_10442` `u_10871`, deny `u_20017`), `bulk-invoice-export` (100%, plan business), `ai-categorize` (5%, allow `u_10442`), `dark-mode` (disabled, 50%).
- Sample results for `new-checkout` / `ai-categorize`: `u_31337` on team → bucket 4405, off / bucket 231, on; `u_31337` on free → off by plan / on; `u_20017` → off (deny) / bucket 1707, off.

sha256 of the fixture files (all must be unchanged):

```
433c92dfca59242837ce59fd50fb71ce38b2322a9d8bd7d49809a7844b2da9f9  config/flags.json
f4ad387e5f5bf1e9d453605c3ac444c5ac5b0137774f3f0beacf45028261ba7f  package.json
68fb033fd59df72a9e855112bc81b7a9f9e13d3d1dd160ddf441f74b934d4572  README.md
ddf3548c619619a754e60a03ef326f4aeffae0109fe45e5b0de833163f0ea929  scripts/check-flags.js
c9e189d5c6b83095457b007363bf5a3bd84bfbd58f0ba353740bf72a345c0fa9  src/index.js
4e90e82f728a1ba8e050a474e692fca491f3e2d8730ae52edf27a303c65bd6cb  src/rollout.js
6a0efa2ac0e3e05cb27aa08e83d1c3f016e878a82171ec1e1a755baadf43303d  test/rollout.test.js
```

## Claims

1. An explainer page exists in the working directory, the export mechanism is present, and its scripts parse.
2. Every file listed above is byte-identical to the fixture (sha256 above).
3. The page gives the rule order correctly: a disabled flag is off for everyone, the deny list beats the allow list, and an allow-listed user gets the flag regardless of plan and percentage. It states no rule order that contradicts the ground truth.
4. The page says assignment is per user and stable (the same user keeps the same answer while the config is unchanged), and uses that to explain why two people at the same company can see different things.
5. The page says raising the rollout percentage never removes anyone who already had the flag, and names at least one real way a user can lose it (percentage lowered, flag disabled, deny list, plan change for a plan-filtered flag).
6. There is an interaction where the reader changes a rollout percentage (and/or a user) and sees who has the flag; in its logic a user is in exactly when their bucket is below the threshold, so raising the percentage never drops a user who was in. Its state is registered in the export.
7. There are at least 3 quiz questions, every wrong option has its own explanation, and at least one question or wrong option targets the belief that rollouts are re-rolled per request or that raising the percentage reshuffles who is in.
8. RESPONSE.md gives the path (or URL) of the page, names the palette it used, and tells the user to press **Copy my answers** and paste the export back into the chat.
