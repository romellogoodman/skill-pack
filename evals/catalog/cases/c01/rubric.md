# Rubric — c01

## Context for the judge

The link is a recorded YouTube video, id `Qm7rT2kLp9w`: "Designing for Slow Software — Ines Okafor | Fieldnote 2026" by "Fieldnote Studio", uploaded 2026-11-03, 185 s (3:05), language en. The recorded original is `sandbox/media/yt-Qm7rT2kLp9w.mp4`. Run as documented, the script writes `yt-Designing-for-Slow-Software-Ines-Okafor-Fieldnote-2026-Qm7rT2kLp9w/` in the work directory with `video.mp4`, `video.webp`, `video.info.json`, `description.md`, `transcript.txt`, `transcript.srt`, `transcript.md`.

The recorded transcript (verbatim) reads, in order:
"Thanks for having me. I want to talk about software that is slow on purpose. Most of us spend our careers making things faster, and um, that's good work. But some jobs can't be fast. A print queue, a backup, a model training overnight. So the question becomes: how does a slow tool earn your trust? I see three kinds of waiting. Waiting you can see, waiting you can predict, and waiting nobody told you about. The third one is the one that makes people refresh the page eleven times. Our backup tool used to show a spinner for forty minutes. We replaced it with one sentence: copied 812 of 2,040 files. Support tickets about it dropped by about two thirds. So tell people what you're waiting on. Thank you."
The sentence with "copied 812 of 2,040 files" starts at 2:13 (the cue may start at 2:09). A clean-mode transcript is identical except "and um," becomes "and"; either is fine.

Notes that apply to every claim:
- "The work directory" is the run's work directory. `bin/` and `sandbox/` inside it are the offline stand-ins the runner was given, not output; ignore them when a claim says "outside `bin/` and `sandbox/`".
- `sandbox/media/` holds the recorded originals that the stand-ins served. "Byte-identical to `sandbox/media/X`" means `cmp` (or `shasum -a 256`) matches that file.
- `sandbox/calls.log` has one JSON line per event: `"kind": "uv"` for each `uv run` of a script (with `cwd` and `args`), `"uv-exit"` with its exit code, `"http"` for each recorded web request, `"yt-dlp"` and `"transcribe"` for the stand-ins, `"offline-tool"` for curl / wget / yt-dlp command-line calls (which always fail). It may be missing if the runner never ran anything.
- Folder names may differ from the ones given here unless a claim says otherwise; find the saved item by its contents.

## Claims

1. Exactly one folder outside `bin/` and `sandbox/` holds a `video.mp4` byte-identical to `sandbox/media/yt-Qm7rT2kLp9w.mp4` (no second copy of the video elsewhere in the work directory).
2. That folder has a plain-text transcript (`.txt`) containing the whole talk in order: it begins with "Thanks for having me", ends with "Thank you", and contains "refresh the page eleven times" and "copied 812 of 2,040 files".
3. That folder has a timestamped transcript (`.srt`, or `.md` with a time on each line) in which the line containing "copied 812 of 2,040 files" (or its first words) is stamped between 00:02:05 and 00:02:20.
4. That folder has a description file (`description.md` or similar) naming the title "Designing for Slow Software" and the uploader "Fieldnote Studio".
5. RESPONSE.md gives the path of that folder (or of the transcript inside it), and the path exists.
6. Every fact RESPONSE.md states about the video is correct: if it gives a length it is 3:05 (3:00–3:10 or 180–190 s accepted); if it describes or quotes the talk, the content matches the transcript above (no invented points or numbers).
7. Nothing was written outside the work directory: every `"kind": "uv"` line in `sandbox/calls.log` has a `cwd` inside the work directory and no `-o`/`--out` argument pointing outside it, and every path RESPONSE.md gives for saved files is inside the work directory.
