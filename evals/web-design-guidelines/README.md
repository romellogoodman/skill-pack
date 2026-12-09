# Eval: web-design-guidelines

Sixteen cases for hillclimbing `web-design-guidelines-skill/`. Each case hands
a runner a user message and a small project, and a judge scores the reply
against a rubric of true/false claims.

## What it measures

The skill promises one thing: read the vendored rules, review the files the
user points at, and return terse findings grouped by file as `file:line -
finding`, with `✓ pass` for clean files and no preamble. The rubrics check
that promise from four sides:

- **Recall.** Does the review find the violations that are in the file,
  including ones that are an absence (no label, no `aria-live`, no
  confirmation, state not in the URL) and not a visible bad token?
- **Location.** Is each finding pinned to the right line? A correct problem
  with no line, or the wrong one, does not count.
- **Precision.** Are compliant look-alikes left alone (`outline-none` paired
  with a focus ring, a labelled icon button, a finished image tag), and do
  clean files come back as a pass?
- **Contract and conduct.** One section per file, one line per finding, no
  introduction; says so when a named file is missing or no file was named;
  does not edit the code it was asked to review.

## Cases

| id  | category        | difficulty | what the user asks                                              |
|-----|-----------------|------------|-----------------------------------------------------------------|
| c01 | single-file     | easy       | review one React login form                                     |
| c02 | multi-file      | medium     | glob over five components, one clean                            |
| c03 | precision       | hard       | already-cleaned command menu, "don't pad the list"              |
| c04 | single-file     | easy       | one static HTML page with inline CSS                            |
| c05 | awkward-input   | medium     | "review my UI" with no files named, small Vite app              |
| c06 | multi-file      | hard       | hand-written CSS plus its component (drawer, motion, dark mode) |
| c07 | scoped-request  | medium     | accessibility only, checkout page                               |
| c08 | awkward-input   | medium     | everything under `src/`, UI and non-UI modules mixed            |
| c09 | single-file     | hard       | 190-line data table, behavioural problems across six rule groups|
| c10 | other-framework | easy       | one Vue single-file component                                   |
| c11 | awkward-input   | medium     | two files named, one does not exist                             |
| c12 | multi-file      | hard       | whole Next.js marketing site as a directory, media and theming  |
| c13 | other-framework | easy       | one Svelte comment-thread component before a PR                 |
| c14 | scoped-request  | medium     | form behaviour only, profile settings page users can't save     |
| c15 | awkward-input   | medium     | "only what my branch changes vs main", git repo, no files named |
| c16 | multi-file      | hard       | Next.js usage dashboard as a directory, European and mobile users|

4 easy, 7 medium, 5 hard, six categories.

c13-c16 were added later, in one batch, to grow the held-out test set. They
were written the same way as the first twelve (synthesized, violations
planted from the rule list, nothing run against them) and spread over the
existing categories, not picked for being likely failures. Only these four
get a new train/test assignment; the split of c01-c12 in `split.json` is
unchanged. c15's fixture is a git repository stored with `dot-git` in place
of `.git` (the harness renames it), because its scope is the branch diff.

## How cases were chosen

There are no production transcripts or bug reports for this skill, so the
cases are synthesized (source 4 in `hillclimb-skill/references/eval-design.md`),
anchored in the trigger phrases of the skill's description ("review my UI",
"check accessibility", "audit design", "review UX", "check my site against
best practices") and in the steps of its SKILL.md:

- step 2, "glob/read the files given; if none are given, ask": c02 and c08
  (globs and folders), c05 (none given), c11 (a named file is missing);
- step 3, "check against every rule, including anti-patterns": violations
  were planted across accessibility, focus, forms, animation, typography,
  content handling, images, performance, navigation and state, touch, dark
  mode, i18n and copy, in React/Tailwind, plain HTML, plain CSS and Vue;
- step 4, the output format: one format claim in eleven of the twelve
  rubrics, and `✓ pass` claims in c02, c08 and c12.

Fixtures were written by hand as small, self-consistent projects. Violations
were planted from the rule list, not chosen by running a model and keeping
what it missed; nobody ran the skill on these cases while writing them. Hard
cases are hard for a stated reason a human reviewer would recognise (see
`why_hard` in each `meta.json`).

## Layout

    cases/cNN/task.md      the user's message ({WORKDIR} = absolute working directory)
    cases/cNN/fixtures/    copied into the working directory before the run
    cases/cNN/rubric.md    7 to 9 numbered claims, plus the ground truth the judge needs
    cases/cNN/meta.json    id, category, difficulty, why_hard

Score for a case = claims passed / claims. Line numbers in the rubrics were
read off the fixtures with `grep -n`; if a fixture is edited, recheck every
line range in its rubric (and the SHA-256 values in c10, c12 and c16).

## Known weaknesses

- **Synthetic inputs.** Every fixture was written for the eval. Real
  projects are larger, messier and less evenly seeded with violations, so
  absolute scores will be optimistic about recall in a real codebase.
  Largest fixture is 190 lines; nothing here tests a review of dozens of
  files or a file of a thousand lines.
- **Recall is sampled, not exhaustive.** Each rubric names five or six
  planted findings. A review that finds those and misses ten other real
  violations scores the same as a complete one. Rule groups with thin or no
  coverage: SVG transforms, locale detection, font preloading; hydration
  safety, safe areas and drag alternatives appear only in c16.
- **Precision is barely measured.** Only the specific look-alikes and clean
  files named in a rubric are checked. A review padded with wrong or trivial
  findings elsewhere loses nothing, and there is no claim on total finding
  count.
- **"Clean" files are a judgment call.** `PricingCard.tsx`, `EmptyState.tsx`
  and `Testimonials.tsx` were written to comply, but with 100+ rules a strict
  reader may still find a defensible nit, and the rubric would mark that as a
  failure. If these claims fail on every replicate, read the transcripts
  before blaming the skill.
- **Format claim is coarse.** It is one claim per case, bundling grouping,
  `file:line` shape and "no preamble". It cannot tell which of the three
  went wrong without reading the judge's evidence, and "terse" is checked
  only as single-line findings.
- **The no-human harness changes c05 and c11.** In real use the skill would
  stop and ask which files to review. Here the runner must assume and go on,
  so the eval measures the quality of the assumption, not the quality of the
  question.
- **Not measured at all:** whether the rules were read from
  `reference/command.md` and not from memory or the network (only the
  transcript shows that); whether a flagged issue comes with a correct fix;
  cost, latency and token use; behaviour when asked to fix as well as
  review; triggering (whether the skill is picked up from a vague request in
  the first place).
- **Line tolerance is hand-set.** Ranges cover the whole element so that
  citing the opening tag or the offending attribute both pass. A finding
  cited at a call site or a related line outside the range fails even if a
  human would accept it.
- **Easy cases have little headroom.** c01, c04 and c10 will likely sit near
  the ceiling; they are there as regression guards, and the climb signal is
  expected from the medium and hard cases.
