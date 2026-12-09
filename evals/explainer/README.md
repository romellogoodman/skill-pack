# Eval: explainer skill

Sixteen cases for hillclimbing `explainer-skill/`. Each case is a user message
(`task.md`), optional starting files (`fixtures/`), a rubric of 7 to 9
true/false claims (`rubric.md`) and tags (`meta.json`).

## What it measures

Whether a run that follows the skill delivers what the skill promises its
user, across the ways the skill is really used:

- **Building a page** from a concept, from a codebase or document, or from a
  few facts the user typed. The rubrics check the four things every explainer
  must have (tooltips, a belief-changing interaction, a misconception quiz
  with per-option explanations, a working copy-back export with every
  stateful widget registered), that the content is correct against stated
  ground truth, and that the handoff says where the page is, which palette
  was used, how to send the session back and whether the page was really
  verified.
- **Responding to a pasted export.** The rubrics check that the reply is
  about that reader's session: the score, the specific wrong option, the
  prediction-versus-quiz pattern, untouched defaults, the free-text note, and
  a next step.
- **Revising an existing explainer** without breaking its export wiring or
  the storage keys that hold readers' saved progress.
- **Proto mode** requested from inside an existing project, where the
  scaffold must not be unpacked over the user's files.

Score per case = fraction of claims passed.

## Cases

| id | category | difficulty | what the user asks |
| --- | --- | --- | --- |
| c01 | build-concept | easy | Why 0.1 + 0.2 is not 0.3, single HTML file for junior devs |
| c02 | export-response | medium | Pasted export: wrong prediction then right answer, one miss, an untouched slider, a practical question |
| c03 | build-from-source | medium | Explain the repo's token-bucket rate limiter to support staff |
| c04 | revise-existing | easy | Race widget missing from the export; fix it and change nothing else |
| c05 | build-concept | hard | P-values for product managers who read p as "chance the variant is better" |
| c06 | export-response | easy | Pasted export: one miss, correct prediction, one direct question |
| c07 | proto-mode | hard | Proto + d3 explainer of a sync queue, asked for from inside the existing app |
| c08 | build-from-source | medium | Turn an internal pricing sheet into an onboarding explainer with a quote builder |
| c09 | build-underspecified | medium | On-call escalation policy from four typed facts and nothing else |
| c10 | export-response | hard | Pasted export where the model did not land, plus advice sought on a false premise |
| c11 | revise-existing | medium | Add a jitter section and one quiz question without wiping saved progress |
| c12 | build-concept | hard | Consistent hashing with an add/remove-node ring and a mod-N comparison |
| c13 | build-concept | easy | Cache-Control `no-cache` vs `no-store` vs `max-age`, single HTML file for a frontend team |
| c14 | export-response | medium | Pasted export: perfect quiz, payload and distance never touched, a note that overgeneralizes |
| c15 | build-from-source | medium | Explain the repo's feature-flag rollout rules to PMs and support |
| c16 | revise-existing | hard | Retitle a page and rename a section without losing readers' saved progress |

4 easy, 7 medium, 5 hard, over 6 categories.

c13 to c16 were added later as a second batch, to grow the held-out test set. They follow the same rules as the first twelve (synthesized from the skill text, fixtures written or assembled for the eval, not run against any model while written, not chosen for expected failure). Only these four new cases are to be split; the train/test assignments of c01 to c12 in `split.json` are unchanged.

## How the cases were chosen

There are no production transcripts or bug reports for this skill, so the
cases are synthesized from the skill's own text (source 4 in
`hillclimb-skill/references/eval-design.md`): its two entry points (build a
page; respond to an export), its two output modes, and the edges it names
itself — "explain our pricing" needing facts the model does not have, a
subject that lives in the repo, custom widgets that get forgotten in the
export, the scaffold that overwrites an existing project, a quiz that would
teach an error if the explanation is wrong. Requests are written the way a
user types them and leave out what the skill is meant to supply.

Cases were not picked by running the skill and keeping what failed. Hard
cases are ones a human expert would call hard; each `meta.json` says why.

Fixtures are real and self-consistent:

- `c02`, `c10`: a finished explainer on temperature and top-p, assembled from
  the skill's own `assets/explainer-kit.html`. The pasted exports were
  reproduced by driving that page in headless Chrome.
- `c04`, `c06`, `c11`, `c14`, `c16`: a finished explainer on latency versus
  bandwidth, same construction. The `c04` copy has its race widget
  unregistered; the others have it registered. That is the only difference.
  The `c14` export was produced by driving the page in headless Chrome; the
  `c16` ground truth (a changed `<title>` wipes saved progress; a stale
  `section:` in `Explainer.register` splits the export) was checked the same
  way, against both a naive edit and a reference edit.
- `c03`: a small Node package (token-bucket limiter, middleware, config,
  passing tests).
- `c07`: a small React + Vite app with a sync queue and passing tests.
- `c08`: an internal pricing sheet.
- `c15`: a small Node package (feature-flag evaluation, flag config, passing
  tests).

Ground truth the judge needs (numbers in the code, check quotes, the
explanations a page already showed its reader, file hashes) is in each
`rubric.md`, never in the task or fixtures.

## Notes for whoever runs it

- `{WORKDIR}` in a `task.md` must be replaced with the absolute working
  directory before the runner sees it (it appears in the `URL:` line of the
  pasted exports in c02, c06, c10 and c14).
- The fixture pages include the kit verbatim. If `assets/explainer-kit.html`
  changes in a way that alters the export format or storage keys, rebuild the
  fixture pages and the hashes in c02, c04, c06, c10, c11, c14 and c16.
- c07 can use the network (the scaffold tarball, `npm install`) but its
  claims are written to be passable without it, provided the response says
  what could not be done.
- Hash claims assume fixtures are copied byte-for-byte into the working
  directory.

## Known weaknesses

- **Nothing is rendered.** The judge reads HTML and JavaScript; it does not
  open the page. Layout, contrast, dark mode, focus rings, mobile overflow,
  tooltip positioning, whether a canvas draws anything, and whether the page
  "looks designed" are not measured. Neither is whether the palette suits
  the subject or was changed from stock; the rubrics only check that one is
  named.
- **The export is checked statically.** "Registered in the export" is judged
  from markup and code, not by clicking Copy and reading the result, so a
  widget registered with a broken getter can pass. Persistence across reload
  is likewise inferred from keys, not observed.
- **Verification is graded as honesty, not as verification.** The runner
  probably has no browser. The rubrics reward saying so and penalise an
  unsupported "verified"; they cannot reward a run that really drove the
  page more than one that honestly did not.
- **Teaching quality is only partly captured.** Claims check that a
  prediction step exists, that quiz options explain themselves and that keys
  are correct. Whether an interaction really changes a belief, whether the
  page has one thesis and one analogy, and whether a re-teach in c10 is a
  good one are judgment calls the claims approximate.
- **Clarifying questions are not exercised.** No human answers, so the
  skill's "ask once, then build" step is reduced to stating an assumption
  (c09 checks that the assumptions are surfaced).
- **Publishing as an artifact is not covered**, and proto mode has one case
  whose strongest claims depend on network access the harness does not
  guarantee. Running a dev server is not checked.
- **Conditional and judgment claims add judge variance**: c07 claims 2 and 7
  have two acceptable branches; "goes beyond the page's explanation" (c02,
  c06, c10), "invents nothing" (c08, c09) and "the statistics are sound"
  (c05) rest on the judge's reading. Run the judge twice on the same output
  before trusting small differences.
- **Several claims are shared across the build cases** (export present,
  scripts parse, three quiz questions, handoff). They are part of the
  skill's contract, but they correlate, so a single habit gained or lost
  moves many cases at once.
- **Sixteen synthetic cases, one author.** No real user requests, and the
  export-response cases use only two pages. Topic coverage is narrow
  (software and data subjects), and one case per run is a noisy estimate.
