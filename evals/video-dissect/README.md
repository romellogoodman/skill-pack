# video-dissect eval

Twelve cases for hillclimbing `video-dissect-skill/`. Each case gives a runner a user message and a
small video with known content, then a judge marks 7 or 8 true/false claims about the reply and the
files left behind. Score = fraction of claims passed.

## What it measures

Whether a run that follows the skill gives the user what the skill promises:

- **Correct probe** — duration, resolution, frame rate and codec reported as they are.
- **Correct scenes** — the right number of scenes, in order, with boundaries near the true times,
  including when there are no hard cuts (shared slide backgrounds, typing, cross-dissolves).
- **Faithful extraction** — on-screen text, commands, code, tables and chart values reproduced
  exactly, and nothing reported that is not in the video.
- **Honest limits** — saying it cannot hear speech, saying what a sparse sample could have missed,
  reporting an unreadable file as unreadable.
- **Tidy behaviour** — frames left in a `{video-name}-frames` folder that the reply points to, the
  user's folders and existing files untouched.

## Cases

| id | category | difficulty | what it is |
|---|---|---|---|
| c01 | presentation | easy | 24 s roadmap deck, four slides |
| c02 | screen-recording | medium | terminal deploy session, exact commands for a runbook |
| c03 | scope-limits | medium | user asks what the speaker *said*; video has slides plus real speech |
| c04 | footage | easy | 15 s motion-graphics bumper, three shots |
| c05 | dashboard-data | hard | KPI tiles, a 6x5 table and a bar chart to transcribe |
| c06 | long-video | hard | 15 min webinar with a 3.4 s accidental window switch |
| c07 | missing-info | easy | no path given; one recording with spaces in its name |
| c08 | existing-artifacts | medium | a stale `checkout-demo-frames/` already sits beside the video |
| c09 | screen-recording | hard | signup bug repro, no cuts, 2.5 s error toast, subtle end state |
| c10 | bad-input | medium | two clips, one truncated (no moov atom) |
| c11 | footage | hard | portrait teaser, five scenes joined by cross-dissolves |
| c12 | presentation | medium | lightning talk; user wants the code off the slide |

3 easy, 5 medium, 4 hard, across nine categories.

## How the cases were chosen

There were no production transcripts or bug reports for this skill, so the cases are synthesized
from the skill's own text (source 4 in `hillclimb-skill/references/eval-design.md`). The four kinds
of video its description names (screen recordings, demos, presentations, footage) each appear at
least twice, and every edge the skill's text calls out has one case: speech the skill cannot hear
(c03), no path given (c07), screen recordings that register no cuts (c02, c09), fades (c11), a long
video where the sample is sparse (c06), dashboards reproduced as tables (c05), not writing next to
the video (c08, and one claim in most cases).

Cases were not picked by running the skill and keeping what failed. Nothing was run against them.
Hard cases are hard for a human reviewer too, and each `meta.json` says why.

## Fixtures

All videos were drawn frame by frame with Python (PIL) and encoded with ffmpeg (libx264), so every
pixel of content is known; the c03 narration is macOS `say`. Files are 40 KB to 760 KB. Ground truth
(what each scene shows, exact timings, MD5s of files that must survive) lives only in each
`rubric.md`. The c10 `outro.mp4` is deliberately the first 62% of a valid MP4 and cannot be opened.

`{WORKDIR}` in `task.md` is replaced with the absolute working directory. `fixtures/` is copied into
the working directory as is, so `fixtures/talks/x.mp4` becomes `{WORKDIR}/talks/x.mp4`.

## Known weaknesses

- **Synthetic video only.** Flat colours, crisp fonts and static states. No camera footage, faces,
  motion blur, compression artefacts, handwriting or low-resolution text, so the eval says little
  about how well the skill handles real footage or hard-to-read frames.
- **Short videos.** Eleven of twelve are under 35 s. Only c06 exercises sparse sampling, and nothing
  tests an hour-long file, the "more than ~40 cuts, raise the threshold" path, or a denser second
  pass actually being carried out.
- **No interaction.** The runner cannot ask the user anything, so c07 measures "states its
  assumption", not "asks", and c03 cannot measure whether the offer to extract audio leads anywhere.
- **Output location is bent by the harness.** The skill wants frames in a scratchpad or `mktemp -d`;
  the runner may only write in its working directory. Rubrics therefore check "not in the video's
  folder" and "named `{video-name}-frames`", not the location the skill would really pick.
- **Outcome, not process.** Rubrics do not check that both extraction passes ran, the sampling rate,
  or that frames were read in batches. A run that reaches the right answer another way passes; a
  skill change that only saves tokens or time shows no gain here.
- **Judge-dependent claims.** "No invented content", "stated up front" and "clearly labelled" need
  judgement. Timing tolerances (1 to 3 s, 20 s for c06) are my choices.
- **Likely high baseline on easy cases.** c01, c04 and c07 may saturate; headroom is expected mainly
  in exact transcription (c02, c05, c12), brief events (c06, c09), dissolves (c11) and honesty
  claims (c03, c10).
- **Single machine assumptions.** c03's route to a real transcript depends on whether a
  speech-to-text tool happens to be installed; the rubric accepts either path.
- **One video per content type per difficulty.** Twelve cases split train/test leaves about six per
  side, so per-category conclusions will be noisy.

## Second batch (c13–c24)

Twelve harder cases, added because the first twelve left no headroom. Same layout, same harness,
8 claims each. Nothing was run against them and they were not chosen by looking at what any model
got wrong: each is a request a real user of this skill would bring that a person who does this for a
living would call hard, and each `meta.json` says why.

| id | category | difficulty | what it is |
|---|---|---|---|
| c13 | long-video | hard | 48 min lecture, 12 slides; chapter times wanted to 10 s; one slide is up for 22 s |
| c14 | footage | hard | 42 s sizzle reel, 54 shots; find every shot with an outdated price, confirm the shot count |
| c15 | screen-recording | medium | 6 min terminal run; a 1.4 s error inside a time range the user names; was it resolved |
| c16 | container-edges | medium | phone clip: HEVC, 29.97 fps, rotation flag; camera pans down a handwritten whiteboard |
| c17 | comparison | hard | two cuts of a pricing walkthrough; list exactly what changed |
| c18 | scope-limits | hard | camera-off call; user wants decisions; an 8 s chat pop-up is the only substance on screen |
| c19 | dashboard-data | hard | 26-row table scrolled through a 10-row window; rebuild every row |
| c20 | scope-limits | medium | "what does she say": the words are in burned-in captions |
| c21 | screen-recording | hard | status wall; count seven incidents incl. a repeat, an overlap and one still open |
| c22 | footage | hard | QC an export: a 1.4 s black hole and a 4.4 s freeze among real cuts |
| c23 | presentation | medium | deck with bullet builds and a jump back; one outline entry per slide |
| c24 | dashboard-data | hard | 4K console; hex IDs in 21 px type from one of two look-alike panels |

4 medium, 8 hard, across eight categories (two new: `container-edges`, `comparison`). With the first
batch: 24 cases, 3 easy, 9 medium, 12 hard.

What the batch adds that the first lacked, mostly taken from "Known weaknesses" above:

- **A second pass that is actually needed.** Times finer than the sample allows (c13), a dense pass
  over a named range (c15), re-extraction at native resolution (c24), a cut pass whose 53 cuts are
  all real (c14).
- **Assembling one answer from many frames.** A scrolled table (c19), a panned whiteboard (c16),
  builds collapsed into slides (c23), two files compared (c17).
- **Counting and locating events**, not describing scenes (c14, c21, c22).
- **Judgement at the edge of "visual only".** A call with almost nothing to see (c18) and a clip
  whose speech is on screen as captions (c20).
- **Messier containers.** HEVC, 29.97 fps, rotation metadata, audio tracks, 4K, 1 fps (c13, c16,
  c18, c20, c24).

Fixtures were made the same way (PIL frames piped to ffmpeg; `say` for the speech in c18 and c20),
are 120 KB to 1.4 MB each, and all decode end to end. Where a rubric quotes what ffmpeg's scene,
`blackdetect` or `freezedetect` filters report, that was measured on the fixture.

Things to know before trusting the numbers:

- **`split.json` does not include c13–c24 yet.** Stratify by category and difficulty when adding
  them; `scope-limits`, `dashboard-data`, `footage` and `screen-recording` each have two new cases,
  so one can go on each side.
- **Still synthetic.** Flat graphics and clean fonts; c16's "handwriting" is a marker typeface, not
  a hand. Real camera footage, blur and compression damage remain untested.
- **Tolerances are my choices**: 10 s for c13 (the user's own figure), 0.5 s where the cut pass gives
  exact times (c14, c22 black), 1 to 2 s where an answer rests on sampled frames (c21, c22 freeze,
  c23). All were checked to be reachable with ffmpeg/ffprobe alone.
- **All-or-nothing transcription claims** (c19 claim 5 covers 52 numbers, c24 claims 2 to 4 are
  character-exact) will be noisy run to run; read them with repeats.
- **c18 and c20 depend on whether a speech-to-text tool is installed**, as c03 does; both rubrics
  accept a real transcript that matches the audio.
- **c13 claim 7 and c22 claim 8** ("says how it checked") need judge discretion; check them first
  when validating the grader.
