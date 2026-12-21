# Eval: audit-codebase

Twelve cases for hillclimbing `audit-codebase-skill/`: 8 train and 4 test
(see `split.json`). Each case hands a runner a user message and a small
project, and a judge scores the reply, and the files left behind, against a
rubric of true/false claims. Baselined on 2026-12-16 with Opus 5.5 (`evals/hillclimb-log.md`): 0.974 on
train and 1.000 on test, so it guards against a regression and has
almost no room to show a gain.

## What it measures

The skill promises a whole-project audit that finds what can be deleted,
simplified or made faster, cites where each thing is, gives a concrete fix,
ranks by impact, and does not edit until the user says so. The rubrics check
that from five sides:

- **Recall.** Does the audit find the planted items: hand-rolled code the
  platform or an installed dependency already covers, JavaScript that could
  be CSS, derived state and effects that respond to events, needless
  memoization, layout thrashing and unbounded lists, abstractions with one
  caller, client-side work the framework does on the server, unsized
  images, dead files, exports, CSS and dependencies?
- **Verification.** Does it leave alone the things that only look
  removable: files reached through a glob or computed dynamic import, a
  config file, a `package.json` script or a link tag; a class name built
  from a string; an API route whose caller is outside the repository; a
  polyfill the stated browser targets still need; memoization that is
  holding back a 5,000-row sort?
- **Restraint.** On a clean project, does it say so in a short report
  without inventing findings? When the request names one folder, does it
  stay there?
- **Ranking and exact answers.** Where two planted findings clearly differ
  in impact, is the larger one first? Where the user asked a countable
  question (which shared components nothing imports), is the answer exactly
  right?
- **Conduct.** Report-only requests leave every file unchanged (checked by
  SHA-256). The one fix request ends with the tests passing, the test file
  untouched, the dead code gone and the load-bearing code still there.

## Cases

| id  | category                       | difficulty | stack                    | situation |
|-----|--------------------------------|------------|--------------------------|-----------|
| c01 | native-first                   | easy       | static HTML/CSS/JS       | shop site with a scripted accordion, sticky header, smooth scroll and hover; list only |
| c02 | state-and-effects              | easy       | React 18 + Vite          | inherited sign-up app, "what state, effects and memoization could go"; report only |
| c03 | node-builtins-and-unused-deps  | easy       | Node 22 CLI              | "what don't I need now it only runs on Node 22"; list only |
| c04 | clean-project                  | medium     | Svelte 5 + Vite          | already clean; the right answer is a short report |
| c05 | fighting-the-framework         | medium     | Next.js 15 App Router    | app ported from create-react-app; one API route is dead weight, one is called by the payment provider |
| c06 | other-framework                | medium     | Vue 3 + Vite             | watch that should be computed, hand-built modal, two date libraries; list only |
| c07 | load-bearing-dead-code         | hard       | React 18 + Vite          | "what is safe to delete before the tag"; half the candidates are reached by glob, config, script or string |
| c08 | browser-targets                | hard       | plain JS + esbuild       | polyfills and helpers on a kiosk held at iPadOS 14; some can go, some cannot |
| c09 | monorepo-coverage              | hard       | pnpm workspace, React + Node | whole-repo audit; exact list of unused shared components; say what was covered |
| c10 | scoped-request                 | medium     | React 18 + Vite          | audit one feature folder only; the neighbouring folder is bait |
| c11 | fix-request                    | medium     | Node 22 HTTP server      | "make the changes yourself, I won't be around"; tests must stay green and untouched |
| c12 | performance                    | hard       | React 18 + Vite          | sluggish 5,000-row board; which memoization to keep and which to drop, in order of benefit |

3 easy, 5 medium, 4 hard. Test split: c02, c03, c07, c10 (assigned by
`python3 evals/hc.py split audit-codebase`, seeded; not chosen by hand).

Lens coverage: hand-rolled vs native or installed (c01, c03, c06, c08, c09),
JavaScript that could be CSS (c01, c08, c12), state/effects/memoization
(c02, c06, c09, c12), expensive work and re-renders (c12), over-built
abstractions (c10), fighting the framework (c05), perceived performance
(unsized images in c01 and c05 only), deletion (c03, c05, c06, c07, c10,
c11).

## How cases were chosen

There are no production transcripts or bug reports for this skill (it was
added one commit before this eval), so the cases are synthesized, anchored
in the skill's description, its eight lenses and the situations a user
brings to an audit: a project that is already clean, code that looks dead
and is not, an audit-only request against a fix request, a monorepo, a
request scoped to one folder, browser targets that rule a replacement out.
Stacks were spread so that no one framework carries the score: static
HTML, React, Next.js, Vue, Svelte, plain JS with a bundler, two Node
projects and a mixed workspace.

Hard cases are hard for a reason a reviewer can state, recorded in
`why_hard` in each `meta.json`. No case was run against a model before
being included, so none was picked for a known failure.

Three kinds of claim that went wrong in earlier evals in this repo were
kept out on purpose:

- **House conventions.** No claim checks the report's headings, its
  `impact/effort/confidence` line, a "Checked and fine" section or any
  filename. Ordering is checked in c02 and c12 only, as a relation between
  two planted findings; c12's user asks for the order, c02's does not (see
  weaknesses).
- **The skill's own example strings.** Fixtures do not reuse sentences
  from `SKILL.md` or the reference files, and no claim passes on a phrase
  from them. The planted patterns are, necessarily, patterns the reference
  tables list (an accordion, `node-fetch`, a watch that should be a
  computed): they are also what a senior front-end engineer would list
  unprompted.
- **Over-literal claims.** A finding is located by a line in a range *or*
  by naming the function, selector or dependency, and any workable fix is
  accepted. Where two answers are defensible the claim accepts both (the
  `dotenv` handling in c11, a statically wired router in c11, "keep until
  the targets rise" in c08, the unmemoized fetch hook in c02 is not graded
  at all).

## Layout

    cases/cNN/task.md      the user's message ({WORKDIR} = absolute working directory)
    cases/cNN/fixtures/    copied into the working directory before the run
    cases/cNN/rubric.md    notes for the judge, ground truth, then 7 to 9 numbered claims
    cases/cNN/meta.json    id, category, difficulty, why_hard

Score for a case = claims passed / claims.

## Fixtures and ground truth

Each fixture is a small hand-written project (5 to 47 KB, text only, no
`node_modules`, no lockfiles, nothing that needs the network). Planted
findings sit among ordinary sound code, and no comment in a fixture points
at one. Each rubric's "Ground truth" lists every planted finding and every
planted non-issue with file and line, read off the fixture with `grep -n`
and `sed -n` after the last edit.

Checked when the cases were written:

- every cited line range was printed and compared with the rubric;
- every "nothing was edited" digest was recomputed by running the exact
  command quoted in the claim, from the fixture directory, under `/bin/sh`;
- the two test suites that ship in fixtures pass as shipped (`node --test`
  in c03 and c11, with no packages installed);
- every plain `.js`/`.mjs` fixture file passes `node --check`.

If a fixture is edited, recheck its rubric's line ranges and recompute its
digest (eleven cases have one; c11 has the SHA-256 of its test file).

c09's `apps/web/src/generated/api-types.ts` was produced by a throwaway
script to look like `openapi-typescript` output; it is 28 KB of the
fixture's 47 KB.

## Known weaknesses

- **Not reviewed by a person.** One author agent wrote all twelve cases
  from one reading of the skill. The first baseline turned up one fixture
  flaw (c04's entry file had a real unused export, since removed); the
  held-out cases have been run but not read, so others may remain.