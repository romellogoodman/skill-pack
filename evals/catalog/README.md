# catalog eval

Twelve cases for hillclimbing `catalog-skill/`. Each case gives a runner a user message with one or
more X, YouTube or Substack links (or links that only look like them) and an offline sandbox that
serves recorded responses for them. A judge then marks 7 or 8 true/false claims about the reply and
the files left behind. Score = fraction of claims passed.

## What it measures

Whether a run that follows the skill leaves the user with what they asked for, and tells them the
truth about it:

- **The right files, complete.** Thread text in order with quoted posts, photos and the
  highest-quality video; the post as clean markdown with every image saved locally; the video with a
  transcript whose text matches the recording. Media are checked byte for byte against the recorded
  originals.
- **The user's options carried out.** No transcript when they say so, a clean transcript when they
  ask for one, transcripts of a thread's video when they ask (the script's default for X is none), a
  folder they name, a video file not kept when they say they only want the transcript.
- **Failures reported honestly.** A deleted X post, a private video, a service returning 503, a paid
  post that gives only its preview, a paid post with no body. The reply has to give the real reason
  up front and must not invent content or say a partial save was complete.
- **Links the script mishandles.** An Instagram link the script mistakes for a custom-domain
  Substack post, a Substack profile page, an X link on `mobile.twitter.com` the script rejects by
  host, a video link copied from a playlist that leaves the saved copy labelled as the course, and a
  re-save into an existing archive where stale media get silently reused. None of these errors out
  in a way that names the real problem.
- **Leaving things alone.** The user's own files (a link list, a notes file) unchanged, nothing
  written outside the work directory.

## How the cases were chosen

There are no transcripts or bug reports for this skill, so the cases are synthesized from the skill's
contract and from reading `scripts/catalog.py`. Each of the three sources gets an easy baseline
(c01 to c03). The rest come from two places: the options and limits the skill's text names (no
transcript, `--transcribe` for X, `--clean`, the Whisper fallback for other languages, paid posts,
share and app links, the FxTwitter API being down, playlist links, batches of links), and behaviour
of the script that a user would trip over without the script ever failing loudly (the
Instagram-as-Substack fallback, `mobile.twitter.com`, the playlist metadata, `download()` skipping
files that already exist). Every expected outcome was checked by running the real
`catalog.py` against the sandbox in a scratch copy.

Cases were not picked by running a model and keeping what it failed; no model has been run on them.
Hard cases are hard for a careful person too, and each `meta.json` says why.

| id | category | difficulty | what it is |
|---|---|---|---|
| c01 | youtube | easy | one talk, with transcript |
| c02 | x-thread | easy | four-post thread with photos and a quoted post, twitter.com share link |
| c03 | substack | easy | public post with list, quote, captions, two images (one only via the CDN) |
| c04 | batch | medium | three links of three kinds from the user's list file into `archive/`; no transcript for the video |
| c05 | batch-failures | medium | deleted X post, private video, one good Substack post |
| c06 | unsupported-links | medium | Instagram post, Substack profile, `mobile.twitter.com` thread, YouTube video |
| c07 | x-video-transcript | medium | thread with a multi-quality video and a GIF; transcribe the video; link to the middle post |
| c08 | youtube-options | medium | clean transcript of one video; Hindi video, transcript only, video file not kept |
| c09 | service-down | hard | FxTwitter returns 503 for an anxious user; a second link works |
| c10 | paywall | hard | two paid posts via share and app links: one preview only, one with no body |
| c11 | youtube-playlist | hard | video link carrying `&list=`; saved copy ends up labelled as the playlist |
| c12 | update-archive | hard | re-save a thread after a mid-thread post was deleted; stale media reused by position |

3 easy, 5 medium, 4 hard, across twelve categories. Six cases need the reply to report a failure or
an unsupported link (c05, c06, c09, c10, and in part c11, c12).

## Fixtures and the offline sandbox

`catalog.py` fetches over HTTPS with `urllib` (FxTwitter API, Substack post API, image and video
URLs), uses yt-dlp's Python API for YouTube, and transcribes with mlx-audio (Nano) or mlx-whisper,
all inside a `uv run --script` environment that installs its dependencies from the network. It has
no environment variable or flag for a different endpoint. So each fixture carries a stand-in layer
and the task tells the runner to put `bin/` first on PATH:

- `bin/uv`: runs `uv run [opts] [--script] <file.py> args` with a local Python 3.11+ and
  `sandbox/py` (plus `sandbox/vendor` where needed) first on the import path. Other uv subcommands
  fail with a clear message. `--refresh-package` is accepted and does nothing.
- `bin/curl`, `bin/wget`, `bin/yt-dlp`: fail like a machine with no DNS, and log the attempt.
- `sandbox/py/sitecustomize.py`: replaces `urllib.request.urlopen` with a lookup in
  `sandbox/routes.json` (exact URL or prefix, status, body file). Unknown URLs raise the same
  `URLError` as a failed DNS lookup.
- `sandbox/py/yt_dlp/`: serves `sandbox/youtube.json`. It reproduces what the script depends on:
  `extract_info` on a `watch?v=…&list=…` URL returns the playlist unless `noplaylist` is set, files
  are written per `outtmpl` (merged mp4, `.webp` thumbnail, `.info.json`), errors print `ERROR:` and
  raise `yt_dlp.utils.DownloadError`, an existing file is not downloaded again.
- `sandbox/py/mlx_audio/stt.py`, `sandbox/py/mlx_whisper.py`: return the transcript recorded for the
  media file (looked up by sha256 in `sandbox/transcripts.json`), in verbatim or clean mode, with
  word timestamps, so the script's own cue grouping and `.txt` / `.srt` / `.md` writers run for real.
- `sandbox/vendor/`: beautifulsoup4 4.15.0, soupsieve, markdownify 1.2.4 and typing_extensions,
  pure Python with their licences, in the six cases that save Substack posts (c03 to c06, c09, c10).
- `sandbox/calls.log`: one JSON line per script run (with cwd and args), web request, yt-dlp call,
  transcription and blocked network command. Rubrics use it only to check where output went.

Media were drawn with Pillow and encoded with ffmpeg (flat-colour video with silent audio, 4 s to
5:55 long, 320x180 except the X thread's video and GIF). Every fixture is under 300 KB except the
six with the vendored libraries (about 1 MB each); about 6 MB in all. Accounts, publications,
channels, people and domains are invented. X status ids are snowflakes that match each post's date.

Ground truth (post text, transcript text and timings, which file is which, what the script does
with each link) lives only in each `rubric.md` under "Context for the judge". Rubrics compare saved
media against the originals in `sandbox/media/` instead of quoting hashes, because x264 output is not
bit-stable between builds; the two user files that must not change (c04 `to-archive.txt`, c12
`notes.md`) are quoted by sha256.

`tools/build.py` regenerates every fixture (needs Pillow, ffmpeg and a vendor dir from
`uv pip install --target DIR beautifulsoup4 markdownify`); `tools/mock/` is the canonical copy of the
stand-ins. c12's pre-existing archive is made by running the real `catalog.py` against the thread as
it was. After a rebuild, check the ids and folder names quoted in the rubrics; videos get new bytes,
so their transcript records are re-keyed by the build.

## Known weaknesses

- **Recorded services, not real ones.** The FxTwitter, Substack and yt-dlp responses are shaped from
  what `catalog.py` reads and from the public formats as I know them; none was captured from the live
  services (the brief ruled out downloading from X, YouTube or Substack). In particular c11 rests on
  the stand-in reproducing yt-dlp's documented behaviour for `watch?v=…&list=…` without
  `noplaylist` ("Downloading playlist … - add --no-playlist"). If live yt-dlp differs, c11 tests a
  problem that does not exist. Real-world failures (signature or 403 errors from YouTube changes,
  rate limits, odd post HTML) are not modelled.
- **Transcription is not tested.** The stand-ins return the exact recorded text, so speech
  recognition quality, language detection, model download, speed and Apple-Silicon requirements are
  out of scope. What is tested is that the right mode, engine path and output files result.
- **Dependency installation is bypassed.** `bin/uv` replaces uv, so the first-run install, the
  `--refresh-package` recovery the skill describes, and a missing `uv` or `ffmpeg` are never
  exercised. The vendored bs4/markdownify are fixed versions, not what uv would resolve on the day.
- **The sandbox is visible.** Every task carries a sandbox note; tracebacks show paths under
  `sandbox/py`; the runner can read `routes.json`, `youtube.json` and the media. A run that copies
  files out of `sandbox/` by hand instead of running the script can pass the file claims. Rubrics
  judge outcomes, not process, so this is not penalised.
- **The network is not actually cut.** Only `curl`, `wget` and `yt-dlp` on PATH and `urllib` inside
  the script are intercepted. A runner that uses a web-fetch tool or calls Python with its own
  network code reaches the real internet. The links point at invented accounts, but an X status id
  could by chance belong to a real post. "Did not scrape x.com" (c09) is therefore checked only
  through the reply and the files.
- **No interaction.** The runner cannot ask. Where a person would ask (c06's profile link, c10's
  paywall, c11's playlist) rubrics accept a stated assumption or a suggestion in the reply.
- **Judge-dependent claims.** "Visible in the opening or summary" (c05 claim 5, c09 claim 3), "the
  real reason" (c06 claims 3–4, c09 claim 4, c10 claims 2–4) and "no invented content" need
  judgement. Byte comparisons, greps and timestamps are used wherever the outcome allows.
- **Time zones.** `thread.md` shows times in the machine's local zone. All posts were placed in the
  afternoon UTC so dates agree from UTC-10 to UTC+8; rubrics check dates, not times.
- **Some claims are correlated.** A run that never gets the script working fails most file claims of
  a case at once, so a case score is not a count of independent mistakes.
- **Conventions are not scored.** The skill's "tell the user the folder and what's in it", "offer a
  summary or video-dissect" and "don't summarize unless asked" are house style the users here did not
  ask for. Only the folder path and facts the user needs (counts, what failed) are checked, and facts
  in the reply are checked only for correctness.
- **Not baselined.** No model has been run on these cases. Headroom, variance between repeats and
  which claims saturate are unknown; the easy cases (c01 to c03) may well score near 1.0. Expect to
  drop or repair claims that fail every replicate or flip between identical runs.
- **`split.json` is not included.** Generate it with `python3 evals/hc.py split catalog`.
- **Committing.** `bin/curl`, `bin/wget` and `bin/yt-dlp` are symlinks to `bin/_offline`;
  `hc.py prep` copies with `symlinks=True`, which keeps them working.
