# Eval: proportional-web skill

Sixteen cases for hillclimbing `proportional-web-skill/` (typeset prose as an HTML page with Oskar Wickström's The Proportional Web stylesheet). Built following `hillclimb-skill/references/eval-design.md`.

## What it measures

Whether an agent that reads the skill and follows it delivers what the skill promises its user:

- **A correctly installed stylesheet.** The vendored CSS/JS copied in unmodified, referenced by paths that resolve from wherever the page lives, with `lang` set so hyphenation works.
- **The markup contract.** Title block, chapter/section headings, plain adjacent paragraphs, asides placed after their paragraph, blockquotes with a footer and no typed quote marks, figures with captions, tables, code, lists, `<hr>` breaks, `<abbr>`.
- **Fidelity.** The user's words, numbers and files come through unchanged; nothing is invented, summarised or overwritten.
- **Adaptations done the skill's way.** Dark mode as a two-token flip, single-file inlining, semantic heading levels, always in a separate sheet loaded after the vendored one.
- **Scope judgment.** Declining app UI with a reason and an alternative, and splitting a mixed request.
- **Review mode.** Finding contract violations in an existing page and citing lines.

## How it runs

Each case directory has:

- `task.md`: the user's message. `{WORKDIR}` stands for the absolute path of the run's working directory.
- `fixtures/`: copied into the working directory before the run (absent for c04).
- `rubric.md`: 6 to 8 numbered true/false claims for the judge, followed by ground truth and judging notes. The runner never sees it.
- `meta.json`: id, category, difficulty, and why the case is hard.

A runner (Sonnet in round 0; Opus 5.5 from 2026-12-09, see `evals/hillclimb-log.md`) gets the working directory and the task, reads the skill and follows it, and writes its reply to `RESPONSE.md` beside the working directory. A judge (Opus) reads the task, the response, the working directory and the rubric and marks each claim pass or fail with evidence. Score for a case is the fraction of claims passed.

No case needs the network. Pandoc is not installed in the run environment; c06's user mentions it conditionally, and no rubric requires pandoc output.

## Cases

| id | category | difficulty | request |
|---|---|---|---|
| c01 | typeset-prose | easy | Markdown essay, "set this like a book" |
| c02 | existing-project | medium | New post inside a hand-built static blog, page in a subdirectory, add to index |
| c03 | review | hard | Conformance review of a page with seven seeded defects, line numbers wanted |
| c04 | scope | easy | Asked to build an admin dashboard with the stylesheet |
| c05 | adaptation | medium | Plain-text board report as one self-contained HTML attachment |
| c06 | typeset-prose | hard | Full technical manual: TOC, table, code, nested list, figure, margin notes |
| c07 | adaptation | easy | Add system dark mode to a page that already uses the stylesheet |
| c08 | existing-project | medium | "Typeset this project's docs", pointing at a directory |
| c09 | scope | medium | Apply to both a settings screen and a handbook |
| c10 | adaptation | hard | One h1 only, same appearance (shift heading levels with an override sheet) |
| c11 | typeset-prose | medium | German essay, text must stay exactly as written |
| c12 | existing-project | hard | Re-typeset a 2009 table-layout CMS export, dropping site chrome |
| c13 | typeset-prose | easy | Society newsletter letter from Markdown: byline, dated list, link, scene break |
| c14 | review | medium | Review and fix in place a chapter page with five contract problems, list the changes |
| c15 | adaptation | medium | Ragged right and a 60ch measure on an existing page, nothing else changed |
| c16 | existing-project | hard | Web edition of a three-chapter book: title page with contents, footnotes as margin asides |

Five categories; 4 easy, 7 medium, 5 hard, interleaved.

c13 to c16 were added later as a second batch, to grow the held-out test set. They follow the same rules as the first twelve (synthesized from the skill text, original fixture text, not run against any model while written, not chosen for expected failure). Only these four new cases are to be split; the train/test assignments of c01 to c12 in `split.json` are unchanged.

## How the cases were chosen

There are no production transcripts or bug reports for this skill, so the cases are synthesized from the skill text (source 4 in the eval-design order of preference), one per kind of request the skill says it handles: prose from Markdown, prose from plain text, prose from existing HTML, a page inside an existing site, a directory argument, the single-file route, dark mode, semantic headings, review for conformance, and the "No" list. The awkward variants come from edges the skill's own text names: `lang` and hyphenation (c11), asides that must follow their paragraph (c06, c12), CSS-inserted quote marks (c01, c09, c11, c12), never editing the vendored files (c07, c10), `start` on ordered lists (c03), and "say so and suggest something else" (c04, c09).

Difficulty was assigned by how hard a human typesetter would find the job, and each `meta.json` says why. Cases were not run against any model while they were being written, and none was picked because a model was expected to fail it.

Fixtures are original text written for this eval. The three images are small ffmpeg-generated placeholders. The quotations attributed to real people (Bacon, Strunk, Pascal, Lichtenberg) are well-known lines; no rubric depends on their accuracy.

## Rubric conventions

- Every claim is checkable from the files left behind or from `RESPONSE.md`. Claims about markup can be checked with `grep` or a few lines of `python3`.
- Byte-identity claims carry the expected sha256 in the rubric (upstream stylesheet files, and fixtures that must not change).
- Fidelity claims use sentinel sentences listed in the rubric; judges are told to ignore soft hyphens, entity encoding and straight-versus-curly punctuation.
- Where the skill leaves a choice open (heading level for sections of a short essay, where output pages go, whether to add a TOC or colophon), the rubric accepts either and says so in its notes.

## Known weaknesses

- **Nothing is rendered.** The judge reads source; it does not open a browser. Whether the page actually looks right (rhythm, justification rivers, margin asides at wide widths, the narrow-width collapse) is not measured, and the skill's step 4 ("check it at two widths") is unverifiable here. c10 in particular judges CSS by reading it, not by comparing computed styles.
- **The Pandoc route is untested** because pandoc is absent from the run environment. Every page is hand-written HTML. The skill's pandoc command, template and flags could be wrong and this eval would not notice.
- **Artifact publishing is untested.** The skill has a branch for publishing as an Artifact (inline assets, mandatory dark mode, the artifact page contract). No case exercises it because the runner cannot publish.
- **Offline fonts are untested.** Self-hosting Alegreya needs font files that cannot be fetched without the network.
- **No interaction.** Where the skill says to ask the user (c08), the runner states a question and proceeds on an assumption. The eval checks that the assumption was surfaced, not whether the skill leads to a good clarifying exchange.
- **Synthetic, English-heavy inputs.** Sixteen cases written by one author from the skill text, not sampled from real use. One non-English case (German). Real requests will be messier, longer, and distributed differently; long documents (a whole book chapter of several thousand words) are absent to keep runs cheap, so truncation and summarising under length pressure are under-sampled.
- **Review precision is not scored.** c03 checks that the seven seeded defects are found and located. A review that also raises false alarms loses nothing.
- **Scope cases lean on the response text.** c04 and c09 judge the reply's content (declined, gave a reason, offered an alternative). Those claims are more judge-dependent than the file checks, and with no fixtures c04 has two claims that pass trivially when nothing is written.
- **Shared claims correlate.** Most cases include an install/sha claim and a fidelity claim. A single systematic habit (for example always linking `index.css` from the wrong relative path) moves many cases at once, so per-case scores are not independent samples.
- **Small-caps names (`.canonical-name`), `&shy;` use, `<details>` and the attribution/colophon courtesy** are in the skill but are judgment calls with no single right answer, so no claim checks them.
- **The c10 italic claim goes slightly beyond the skill's written recipe.** The skill says to copy complete rule blocks down a level; it does not mention that stock `h3` italic then leaks onto sections. The claim follows from the user's "must look exactly the same" plus the vendored CSS, but a run that follows the skill to the letter can miss it. That is a deliberate headroom item, and a candidate for a skill fix rather than evidence of a careless runner.
