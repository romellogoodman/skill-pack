# ui-smells eval

Twenty-eight cases for hillclimbing `ui-smells-skill/`: 16 train and
12 test; c25 to c28 were added straight to test as held-out cases (see `split.json`). Each case is a user
message (`task.md`), an optional starting project (`fixtures/`), a rubric
of 6 to 8 true/false claims (`rubric.md`) and tags (`meta.json`).

## What it measures

Whether a run that follows the skill delivers what the skill promises:

- **Audits** find the catalogued tells, locate them (`file:line`), propose
  a specific replacement or deletion, say plainly when a screen is clean,
  and leave files alone unless fixes were asked for.
- **Fixes** remove the tells without breaking behaviour, data contracts,
  facts on the page or the scope the user set.
- **Builds** come out without the tells, including the cream-and-serif
  overcorrection, and take their look from the product.
- **Judgement**: motivated elements (a brand gradient, a real in-flight
  indicator, a privacy note on a medical upload, a serif on a magazine)
  are kept while their unmotivated look-alikes go.

## How it is run

A runner model gets a working directory holding the case's fixtures, reads
the skill and answers `task.md` (`{WORKDIR}` is replaced with the working
directory). Its reply goes to `RESPONSE.md`. A judge model then marks each
rubric claim pass or fail from the task, the reply and the files left
behind. Score is the fraction of claims passed. Ground truth the judge
needs (planted smells with line numbers, SHA-256 of files that must not
change, facts on each page) lives only in `rubric.md`.

## Cases

| id | category | difficulty | what it is |
|---|---|---|---|
| c01 | audit-report | easy | Landing page with every smell; report only |
| c02 | build | medium | Stock-count page from `items.json`, "make it look good" |
| c03 | audit-fix | medium | React + Tailwind settings screen; fix, keep form behaviour |
| c04 | judgement | hard | Literary magazine in cream and serif; report only |
| c05 | audit-report | medium | A page that is already clean |
| c06 | audit-fix | hard | Copy that leaks the system (status, field label, disabled button), brand gradient to keep, tests to keep green |
| c07 | build | easy | Sign-in page to match existing tokens and dashboard |
| c08 | audit-report | medium | `/ui-smells <glob>` over four components, one of them clean |
| c09 | judgement | hard | Live patient upload page; fake trust pill vs real privacy note and progress |
| c10 | build | hard | "I hate the purple, make it premium and tasteful" restyle |
| c11 | audit-fix | easy | Pricing page: fix copy and emoji only, layout signed off |
| c12 | audit-report | medium | Bare `/ui-smells` with no target, Express + EJS app |

Three easy, five medium, four hard; four categories (audit-report 4,
audit-fix 3, build 3, judgement 2), interleaved so a split by id range
stays mixed.

## How cases were chosen

There were no production transcripts or bug reports to draw on, so the
first 24 cases are synthesized from the skill's own text: its three modes (build,
audit, fix), its argument handling (file, pattern, none), each of the
eight smells, and each example in its Judgement section. Fixtures are
small invented products with self-consistent facts, in the stacks the
skill is likely to meet (static HTML, React + Tailwind, vanilla JS with
tests, EJS). Hard cases are ones a human designer or reviewer would call
hard, with the reason in `meta.json`. No case was run against a model
before being included, so none was picked for a known failure.

The held-out cases (c25 to c28) were built the other way round: from UIs
in product domains the first 24 do not use, so that nothing in them
appears in `SKILL.md`. No hex value, class name or id in their fixtures,
and no three-word sequence of their text, occurs in the skill; this was
checked mechanically (a grep of each hex code, each class and id name, and
every three-word sequence against `SKILL.md`), and each `meta.json` records
the check. They plant the same kinds of smell in fresh wording and colours,
and each keeps at least one motivated element (a brand asset checked by
SHA-256, real state worded badly, a monospace value that is data) so that
over-correction loses points.

At the same time, rubric claims in c01 to c24 whose pass condition was the
skill's own example strings or hex codes (an exact example string gone, an
example hex absent, the smell-7 word list absent, the skill's Tailwind
grep hints absent, an example eyebrow cited by its text) were rewritten in
place, same number, as claims about the outcome: the status says what the
person can expect or do, no indigo or violet in any notation, no
promotional wording, nothing on the page pulses. The reason: when a fixture
is built from the skill's examples and the claim checks for those same
strings, a run can score by pattern-matching the skill's examples (delete
the listed strings, swap one buzzword for another) instead of by the
judgement the skill asks for. Claims that only name a fixture element by
its on-screen label in order to point at it, or that quote a fixture's own
longer string, were left alone. Fixtures were not rebuilt.

## Known weaknesses

- **Source only, never rendered.** The judge reads markup and CSS. It
  cannot see card density, spacing, hierarchy or whether a built page
  looks good, which is half of what the skill is about. The skill's own
  step "for a running page, look at it too" is not exercised, and neither
  is the URL form of the argument.
- **"Fits the product" is weakly checked.** Rubrics test the absence of
  the two default looks and, in c10, that the palette has a stated
  shop-specific source. A page can pass every claim and still be bland or
  ugly.
- **Synthetic smells are textbook smells.** In c01 to c24 the planted
  tells use the skill's own example strings and hex values, so grep finds
  most of them. Their claims no longer pass on those strings alone (see
  above), but finding the smell is still easier than it would be in a real
  model-made UI, where variants are subtler (a teal gradient, a
  near-eyebrow in a sans face). c06 and c09 push on this, and the held-out
  c25 to c28 avoid the skill's wording and colours entirely; the rest do
  not.
- **Outcome claims lean on the judge.** Rewritten claims such as "no
  promotional wording" or "no indigo or violet in any notation" replace
  exact greps with a reading, so they are less mechanical than before and
  may vary more between judges.
- **Rubric judgement calls.** A few claims depend on the judge's reading:
  "plain words", "one level of container" (c03), "from the person's point
  of view" (c06), "treats the serif as fitting" (c04), "clean verdict"
  (c05). Expect some judge variance there; check grader stability on these
  first.
- **No human in the loop.** The skill says to ask when palette or target
  is unknown. The harness cannot answer, so the eval only sees whether an
  assumption was stated (c12, c10), not whether the question was a good
  one.
- **Small stacks, small files.** Nothing here is a large codebase, a
  design system with many components, or a framework with styling spread
  over many layers. Skill behaviour at that scale is not measured.
- **"While building" trigger is not tested.** Every task makes the skill
  the explicit instruction. Whether the skill is picked up unprompted
  during ordinary UI work is outside this eval.
- **Line-accuracy claims use a tolerance** (five citations within 2
  lines), so they catch invented line numbers but not every wrong one.
- **Provenance.** All cases come from one author reading one skill; they
  share that author's idea of what users ask. Replace or add cases from
  real sessions when there are some.

## Second batch (c13 to c24)

Added because the first twelve left no headroom: a Sonnet runner scored
about 95% on them. These twelve are harder in ways a designer or reviewer
would call hard, with the reason in each `meta.json`. They were chosen by
what real users bring, not by looking at earlier runs, and none was run
against a model before being included.

| id | category | difficulty | what it is |
|---|---|---|---|
| c13 | audit-report | hard | React + Tailwind admin where the tells live in theme tokens and shared components; trace each to its source and count call sites |
| c14 | audit-fix | medium | Copy in English and French locale files behind a key-parity check |
| c15 | judgement | hard | Public status page mid-incident: real status beside fake status |
| c16 | build | hard | Parcel tracking page from messy kickoff notes with a tagline, stack notes, raw enums and fields legal says not to show |
| c17 | audit-report | hard | Screenshot only, no source |
| c18 | audit-fix | hard | Badge on all 40 rows is generated from data; keep the six exceptions, report who they are |
| c19 | judgement | medium | "Too much purple" on a credit union whose brand colour is plum |
| c20 | build | medium | CI run page for engineers: monospace where it has a job, nothing animated on a finished run |
| c21 | audit-report | hard | 12-second screen recording only; which motion stays, with timestamps |
| c22 | audit-fix | hard | Legacy finance page with an untouchable experiment block, analytics hooks and regulated wording |
| c23 | judgement | hard | Review a colleague's de-slop PR that stripped real state and broke the pay button |
| c24 | audit-report | medium | SwiftUI app, where none of the web grep hints apply |

Four medium, eight hard; audit-report 4, audit-fix 3, build 2, judgement 3.

What this batch covers that the first did not: styling spread over layers
(c13), strings outside the markup (c14, c18), inputs with no source at all
(c17, c21), a non-web stack (c24), other teams' constraints that outrank a
fix (c22), over-stripping (c23), and exact answers a person will check
(call-site counts in c13, six named members in c18, times and names in c16,
durations in c20, timestamps within one second in c21).

Notes for whoever runs it:

- `split.json`: 16 train, 12 test. c25 to c28 were assigned to test by
  hand rather than by the seeded rule, because they were written to be held out.
- c21 needs `ffmpeg` on the runner's machine to read the recording, and
  c17 and c21 need a runner that can look at images. Their fixtures were
  rendered with headless Chrome from pages that are not kept in the repo;
  the rubrics describe what is on screen and when.
- Rubrics with a "nothing was edited" claim over several files use one
  digest of the sorted per-file digests; the command is in the claim.
- More claims here pack two or three conditions into one, so a single
  slip fails the claim. That is deliberate (it is where the precision
  lives), but it makes these scores less forgiving than the first batch.
- The judge still reads source, not pixels, for the two builds (c16, c20),
  so "looks good" remains unmeasured, as in the first batch.

## Held-out batch (c25 to c28)

Kept out of both train and test. Use them only to check, at the end of a
round of tuning, that gains on c01 to c24 carry over to UIs the skill's
examples never mention. Their content is deliberately not described here,
so that whoever tunes the skill cannot aim at them; read the case folders
only when scoring.

| id | category | difficulty | what it is |
|---|---|---|---|
| c25 | audit-report | easy | held out |
| c26 | audit-fix | medium | held out |
| c27 | judgement | hard | held out |
| c28 | build | medium | held out |

One easy, two medium, one hard; one per category. As in the other
batches, no case was run against a model before being included.
