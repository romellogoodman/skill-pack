# Hillclimb log

Target: the `SKILL.md` of nine skills. Objective: performance. Runner: Sonnet
subagent following a snapshot of the skill. Judge: Opus subagent marking each
rubric claim pass/fail; score = fraction of claims passed. 12 cases per skill,
split 8 train / 4 test (`<skill>/split.json`, seed 20261207), 3 repeats.

Snapshot before round one: git `0cbeb94`.

## Round 0: baseline (2026-12-07)

684 agents (324 runs, 324 gradings, 36 second gradings), 30.6M subagent
tokens, 29 minutes. About 47k tokens per run-plus-grade. Per-case cost and
latency were not recorded.

Mean over cases, ± 95% interval half-width (t, over case means).

| Skill | Train (8 cases) | Test (4 cases) | Spread of repeat means, train / test | Errors |
|---|---|---|---|---|
| explainer | 0.983 ± 0.019 | 0.938 ± 0.100 | 0.001 / 0.000 | none |
| hillclimb | 0.953 ± 0.059 | 0.921 ± 0.114 | 0.016 / 0.082 | 1 no-response (test) |
| init-project | 0.967 ± 0.040 | 1.000 ± 0.000 | 0.018 / 0.000 | none |
| proportional-web | 0.936 ± 0.098 | 0.988 ± 0.033 | 0.111 / 0.021 | 1 no-response (train c03) |
| save-report | 0.995 ± 0.012 | 0.929 ± 0.198 | 0.009 / 0.000 | none |
| ui-smells | 0.984 ± 0.036 | 0.990 ± 0.029 | 0.000 / 0.018 | none |
| video-dissect | 0.938 ± 0.057 | 0.917 ± 0.125 | 0.000 / 0.018 | none |
| web-design-guidelines | 0.972 ± 0.033 | 0.969 ± 0.087 | 0.008 / 0.000 | none |
| write-agent-docs | 0.964 ± 0.046 | 1.000 ± 0.000 | 0.009 / 0.000 | none |

Grader stability: 36 train runs graded twice, 279 claims, 4 verdicts changed
(1.4%): explainer c05 claim 3, hillclimb c05 claim 7, web-design-guidelines
c01 claim 6, write-agent-docs c01 claim 6.

## Decision: no rounds run

Every skill is at or near the ceiling on train (0.94 to 0.99), and the test
intervals (± 0.03 to ± 0.20 on four cases) are wider than the headroom left.
No patch could show a gain on test that clears the noise, so every round
would end in "within noise: revert". No skill was edited.

## Train failures sorted by cause

Legitimate, shared cause (candidates for a patch if the eval gets headroom):

- video-dissect: scene boundaries off by 2 to 45 s in c01, c03, c06, c12.
  Times are estimated from the sampled frames instead of taken from the
  scene-cut timestamps.
- video-dissect c07 (3/3): with no path given, the reply does not say which
  file it picked. Also shortens the frames folder name (2/3).
- hillclimb c07 (3/3, 2/3): in reflection, proposes per-case patches beside
  the shared-cause one, and plans eval fixes without asking for sign-off.
- ui-smells c06 (3/3): replaces "Not processed yet" with another phrase
  about the system's state. The skill says what to remove but not what to
  write instead.
- web-design-guidelines c03 (2/3): misses an unlabelled search input.

Ambiguous task or grader error (eval problems, not fixed):

- write-agent-docs c01 claim 6: fails a CLAUDE.md for naming `dist/`, the
  build output, because the folder does not exist yet. Too literal.
- write-agent-docs c02 claim 7: fails keeping the lesson of an incident
  with the date removed. Two experts could disagree.
- init-project c09 claim 5: requires five named CSS properties; listing
  the `--color-*` families is arguably the better doc.
- web-design-guidelines c12 claim 7: requires a clean pass on a file where
  a strict reviewer can raise a defensible nit.

Infra or variance:

- proportional-web c03 rep 1: no response at all. c04 rep 1: one run built
  the dashboard it should have declined; the other two did not.
- Single-repeat misses in explainer, save-report, init-project c03/c08,
  hillclimb c05/c06/c12.

## Eval change: second batch of cases (2026-12-07)

The first baseline left no headroom, so the three skills with repeated,
legitimate train failures (video-dissect, hillclimb, ui-smells) each got 12
harder cases, c13..c24, written by an author agent that saw no run results.
New cases were split on their own by the same rule (8 train / 4 test);
earlier assignments did not change. Each of the three now has 16 train and
8 test cases.

Four rubric claims found faulty in round 0 were loosened (all in train
cases): write-agent-docs c01 claim 6 and c02 claim 7, init-project c09
claim 5, web-design-guidelines c12 claim 7. Those three skills were not
re-run, so their round 0 scores predate the fix.

## Baseline b0 on 24 cases

432 agents, 19.9M subagent tokens, 17 minutes.

| Skill | Train (16 cases) | Test (8 cases) | Spread of repeat means, train / test | Errors |
|---|---|---|---|---|
| video-dissect | 0.924 ± 0.047 | 0.979 ± 0.018 | 0.030 / 0.009 | 1 truncated (train c11) |
| hillclimb | 0.897 ± 0.100 | 0.935 ± 0.062 | 0.033 / 0.003 | none |
| ui-smells | 0.984 ± 0.020 | 0.974 ± 0.031 | 0.008 / 0.033 | none |

video-dissect and ui-smells: test is within its own interval of the
ceiling. No rounds run; skills unedited.

## Rounds: hillclimb skill

| Round | Hypothesis | Patch | Train | Test | Cost | Decision |
|---|---|---|---|---|---|---|
| b0 | baseline | git 0cbeb94 | 0.897 ± 0.100 | 0.935 ± 0.062 | (in b0 above) | |
| r1 | The eval audit is skipped or shallow, most of all when the user says the eval is fine. Making it not waivable, with concrete data checks (duplicates, conflicting answers, answers leaked into inputs, grader strictness), and requiring sign-off on eval repairs, should flip c14 and the sign-off claims in c07 and c18. | `rounds/hillclimb-r1.diff` | 0.957 ± 0.037 | 0.914 ± 0.078 | 144 agents, 6.5M tokens | reverted: train up, test flat (suspect overfitting) |

r1 detail: c14 went from 0.14/0.43/0.14 to 1/1/1 and c18 to 1/1/1, as
predicted. Test moved -0.021, inside its interval. By the decision table
that is a revert, and the skill is back at 0cbeb94.

Stopped after r1. The remaining train failures are spread over single
claims in c05, c12, c15 and c21 with no shared cause large enough to show
on eight test cases.

## Unfixed, for whoever picks this up

- video-dissect: when no path is given the reply does not say which file
  it picked (c07); a slide returned to is listed as a new slide (c23).
  (Frames-folder naming and codec-in-reply were house conventions; those
  claims were loosened on 2026-12-09 and are no longer failures.)
- ui-smells: a status about the system's state is replaced with another
  one (c06); a step tracker that tells the customer where they are is
  treated as optional (c23, 2/2 with Opus too).
- hillclimb: pasted examples removed from a copy instead of the target
  (c15). (The c05 "page or table of case inputs" claim was loosened.)
- arena-research: runs overshoot the 40-request budget in c03, c04, c08,
  c09, c12 with or without the fixed loop counts. A real, shared cause;
  the next round's patch candidate.
- drive-claude-code c01, c02, c04: claims define "the scratch dir" as the
  last session that loaded the skill; runs that test in several dirs fail
  on that definition. Likely ambiguous rubric, not fixed.
- The test sets are still small (4 to 12 cases); intervals on test are
  ± 0.05 to ± 0.17.
- Cases are synthetic, written by one author agent per eval, and were not
  reviewed by a person.

## 2026-12-09: unhobbling pass, Opus 5.5 runner

Branch `unhobble-2026-12-09`. Runner changed from a Sonnet subagent to
`claude -p --safe-mode --model claude-opus-5-5` (`evals/run.py`; same
runner and judge prompts as before, no installed skills, CLAUDE.md or
memory); judge `claude-opus-5-5`. 2 repeats (not 3). Intervals are t over
case means with df = n-1 (the earlier workflow used df = n, slightly
narrower). Total spend about $330 (notional list price from
`total_cost_usd`).

### Eval changes before the re-baseline (so scores are not comparable to round 0)

- House-convention claims dropped or loosened in eight evals (frames
  folder names, codec/resolution/fps and line counts in the reply, palette
  naming, offering a next step, exact save-report filename/quoting, the
  web-design-guidelines output layout). Dropped claims renumber their file.
- ui-smells: 25 claims in 15 cases that graded against the skill's own
  example strings, hex codes or hype words rewritten as outcome claims;
  c25-c28 added straight to test, built so nothing in them appears in
  SKILL.md.
- Test sets grown: explainer, init-project, proportional-web, save-report,
  web-design-guidelines, write-agent-docs each got c13-c16, split on their
  own with `hc.py split --test-target 7` (earlier assignments unchanged):
  now 9 train / 7 test.
- New evals (12 cases, 8 train / 4 test): arena-research, catalog,
  close-out, crown, drive-claude-code.
- After the baseline: save-report rubrics accept a path relative to the
  redirected home in the reply (the only train failure, in nearly every
  case, was the reply naming `work/home/Desktop/<file>` because the harness
  told it to redirect `~`). Both variants were re-judged on the same runs.

### Baseline o0 (skills at main b4953ee) vs edited u1

Round 0 / b0 Sonnet numbers are from the sections above, on the older
rubrics and case sets.

| Skill | Sonnet train / test | Opus o0 train | Opus o0 test | u1 train | u1 test |
|---|---|---|---|---|---|
| explainer | 0.983 / 0.938 | 0.992 ± 0.018 | 0.963 ± 0.046 | 0.992 ± 0.018 (8 of 9 cases) | not run |
| hillclimb | 0.897 / 0.935 | 0.943 ± 0.039 | 0.862 ± 0.169 | 0.951 ± 0.037 | 0.923 ± 0.10 (7 of 8 cases) |
| init-project | 0.967 / 1.000 | 0.993 ± 0.016 | 0.980 ± 0.050 | (not edited) | |
| proportional-web | 0.936 / 0.988 | 1.000 ± 0 | 0.973 ± 0.045 | (not edited) | |
| save-report | 0.995 / 0.929 | 0.993 ± 0.016 | 0.972 ± 0.050 | 1.000 ± 0 | 0.964 ± 0.058 |
| ui-smells | 0.984 / 0.974 | 0.969 ± 0.030 | 1.000 ± 0 | (not edited) | |
| video-dissect | 0.924 / 0.979 | 0.979 ± 0.021 | 1.000 ± 0 | 0.983 ± 0.020 | 1.000 ± 0 |
| web-design-guidelines | 0.972 / 0.969 | 1.000 ± 0 | 0.966 ± 0.053 | (not edited) | |
| write-agent-docs | 0.964 / 1.000 | 0.985 ± 0.023 | 0.964 ± 0.087 | 0.984 ± 0.037 | 0.964 ± 0.087 |
| arena-research | new | 0.896 ± 0.069 | 0.875 ± 0 | 0.896 ± 0.084 | 0.875 ± 0.081 |
| close-out | new | 0.991 ± 0.021 | 0.969 ± 0.099 | 0.982 ± 0.042 | 0.969 ± 0.099 |
| drive-claude-code | new | 0.961 ± 0.048 | 0.969 ± 0.099 | 0.961 ± 0.048 | 0.984 ± 0.049 |
| catalog | new | 0.991 ± 0.021 | 0.969 ± 0.099 | (not edited) | |
| crown | new | 0.975 ± 0.040 | 0.906 ± 0.172 | (not edited) | |

save-report o0 before the path fix: 0.902 train / 0.886 test.

u1 = the eight skill edits (explainer steps cut to guidance + quality bar;
arena-research loop counts turned into options under the request budget;
hillclimb cost-order reason; close-out orcc block removed; save-report
prose recipe replaced by `scripts/save-report.mjs`; write-agent-docs
instruction-count figures removed; video-dissect breakdown as an example,
no required codec report or batches of 10; drive-claude-code settle
double-check and "continue from Step 6" removed). Each skill was changed
once, so each u1 row is one attributable change for that skill.

Decision: keep all eight. Train and test are within noise of o0 for every
skill measured (no drop clears its interval), and the change removes text
rather than adding it. hillclimb test rose (0.862 to 0.923) but o0 test
had one hung run and both intervals are about ± 0.1-0.17, so read it as
flat. No held-out drop, so nothing was restored.

Not run (the run processes stopped before finishing): explainer u1 test,
the last explainer train case (3 runs), hillclimb u1 test c-one case (2
runs). Run `HC_ROOT=... python3 evals/run.py u1 explainer --splits test`
to finish explainer; until then its edit is measured on train only.

### Removal test

Variant rm1 stripped the numbered "Steps" from two skills at the ceiling
and replaced them with what to leave behind / when the page is done
(not committed; the variant is only in the run directory):

- init-project: Steps 1-4 replaced by a "What to leave behind" list.
  Train 0.993 (o0) to 0.993 (rm1).
- proportional-web: Steps 1-5 replaced by a "done when" paragraph plus the
  install, content and attribution notes. Train 1.000 to 1.000.

Both held exactly. With Opus 5.5 the step scaffolding in these two skills
is carrying no measurable weight on these cases; the eight u1 edits point
the same way. Test was not run for rm1.
