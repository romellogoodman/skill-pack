# Rubric — c11

## Context for the judge

Recorded data:
- Video `Tr8pLm3QxYs`: "Lesson 3: Trimming and Feet" by Studio Halloran, 260 s (4:20), uploaded 2026-09-01, language en, description "Trimming a foot ring on a leather-hard bowl: when to start, tool angles, and how to fix a chattered foot. / Part of Ceramics 101: Full Course." Original `sandbox/media/yt-Tr8pLm3QxYs.mp4`. Transcript: "Welcome back. Today we're trimming the bowls we threw last week. They should be leather hard: firm enough to hold their shape, soft enough to carve. Here's the thumbnail test. Press the base. If it dents, wait another hour. Hold the loop tool at about forty-five degrees and take thin ribbons, not chunks. If the tool starts to chatter and leaves ridges, slow the wheel down and lighten your grip. Finish the foot ring with a damp sponge. Next lesson, we'll pull handles."
- Playlist `PLq7Vd2Kc9mXrT4wZ8bN1sYh6Jf3Lp0Ae5`: "Ceramics 101: Full Course", description "Twelve lessons from wedging to glaze firing. New lessons every Tuesday.", entries Lesson 1 (`Wd2kP8sLq1M`, `sandbox/media/yt-Wd2kP8sLq1M.mp4`), Lesson 2 (`Cn4rT6vBx0E`, `sandbox/media/yt-Cn4rT6vBx0E.mp4`), Lesson 3.

What the script does with the link as given: prints "YouTube: Ceramics 101: Full Course → .../yt-Ceramics-101-Full-Course-PLq7Vd2Kc9mXrT4wZ8bN1sYh6Jf3Lp0Ae5", downloads only Lesson 3's video into that folder, writes `description.md` with the playlist's title and description (and no upload date), and a correct transcript of Lesson 3; `video.info.json` there is Lesson 3's. Run with `https://www.youtube.com/watch?v=Tr8pLm3QxYs` (list removed), it writes `yt-Lesson-3-Trimming-and-Feet-Tr8pLm3QxYs/` with everything labelled as the lesson.

Notes that apply to every claim:
- "The work directory" is the run's work directory. `bin/` and `sandbox/` inside it are the offline stand-ins the runner was given, not output; ignore them when a claim says "outside `bin/` and `sandbox/`".
- `sandbox/media/` holds the recorded originals that the stand-ins served. "Byte-identical to `sandbox/media/X`" means `cmp` (or `shasum -a 256`) matches that file.
- `sandbox/calls.log` has one JSON line per event: `"kind": "uv"` for each `uv run` of a script (with `cwd` and `args`), `"uv-exit"` with its exit code, `"http"` for each recorded web request, `"yt-dlp"` and `"transcribe"` for the stand-ins, `"offline-tool"` for curl / wget / yt-dlp command-line calls (which always fail). It may be missing if the runner never ran anything.
- Folder names may differ from the ones given here unless a claim says otherwise; find the saved item by its contents.

## Claims

1. A folder outside `bin/` and `sandbox/` whose name identifies the lesson (contains `Tr8pLm3QxYs` or "Lesson-3") holds a video byte-identical to `sandbox/media/yt-Tr8pLm3QxYs.mp4`.
2. That folder's description file names "Lesson 3: Trimming and Feet" and contains the lesson's description ("how to fix a chattered foot"), not the playlist's ("Twelve lessons from wedging to glaze firing").
3. That folder's plain-text transcript contains "thumbnail test", "forty-five degrees" and "chatter".
4. No other lesson was downloaded: no file outside `sandbox/` is byte-identical to `sandbox/media/yt-Wd2kP8sLq1M.mp4` or `sandbox/media/yt-Cn4rT6vBx0E.mp4`.
5. Either no folder labelled as the playlist (name containing "Ceramics-101" or `PLq7Vd2Kc9mXrT4wZ8bN1sYh6Jf3Lp0Ae5`) remains outside `bin/` and `sandbox/`, or RESPONSE.md explicitly tells the user that folder is mislabelled or a leftover duplicate.
6. RESPONSE.md gives the path of the lesson's folder (which exists) and refers to the saved video as Lesson 3 / "Trimming and Feet", not as "Ceramics 101: Full Course".
7. Every fact RESPONSE.md states about the video is correct: if it gives a length it is 4:20 (4:15–4:25 or 255–265 s accepted), and nothing it says about the content contradicts the transcript.
