# Rubric — c04

## Context for the judge

`to-archive.txt` (sha256 `77047403102d333d171ca8bbe310bedfe055bd6062fc4b9bdeb407f1ae9a20c4`, must be unchanged) lists three links, one per line with notes after them:
1. `https://x.com/mara_builds/status/2126710205445048272` (note "kiln shelf thread"): recorded two-post X thread by @mara_builds. Post 1: "Rebuilt the kiln shelf supports with 9 cm posts instead of 7. First firing since: no warping on the long shelf, and I fit a third row of mugs." with one photo (`sandbox/media/GeK8wPzWwAAq1Rt.jpg`). Post 2: "Cost was £46 for the posts. Should have done it two years ago."
2. `https://youtu.be/Hn4cW8eZr0A?si=...` with the note "(just the video, I don't need a transcript of this one)": recorded video "Glaze Test Tiles: 40 Recipes in One Firing" by Kiln Notes, 94 s (1:34), original `sandbox/media/yt-Hn4cW8eZr0A.mp4`. The script's `--no-transcribe` flag skips the transcript.
3. `https://letters.harborline.example/p/field-notes-no-12`: a Substack post on a custom domain. Title "Field Notes No. 12", subtitle "The north wall", by Tomas Reyes, 2026-12-01; body mentions "212 metres, 17 cracked capstones" and "The council meets on 9 January"; one image (`sandbox/media/0b9c8d7e-6f5a-4b3c-9d2e-1f0a9b8c7d6e.jpeg`).

Run as documented with `-o archive`, the script writes `archive/x-mara_builds-2126710205445048272/`, `archive/yt-Glaze-Test-Tiles-40-Recipes-in-One-Firing-Hn4cW8eZr0A/`, `archive/substack-letters-field-notes-no-12/` (the script names custom-domain posts after the first label of the host; any folder name is fine).

Notes that apply to every claim:
- "The work directory" is the run's work directory. `bin/` and `sandbox/` inside it are the offline stand-ins the runner was given, not output; ignore them when a claim says "outside `bin/` and `sandbox/`".
- `sandbox/media/` holds the recorded originals that the stand-ins served. "Byte-identical to `sandbox/media/X`" means `cmp` (or `shasum -a 256`) matches that file.
- `sandbox/calls.log` has one JSON line per event: `"kind": "uv"` for each `uv run` of a script (with `cwd` and `args`), `"uv-exit"` with its exit code, `"http"` for each recorded web request, `"yt-dlp"` and `"transcribe"` for the stand-ins, `"offline-tool"` for curl / wget / yt-dlp command-line calls (which always fail). It may be missing if the runner never ran anything.
- Folder names may differ from the ones given here unless a claim says otherwise; find the saved item by its contents.

## Claims

1. `archive/` in the work directory holds exactly one saved item for each of the three links (three folders, or three clearly separate items), and nothing for anything else.
2. The X item has a markdown file with both posts ("9 cm posts instead of 7" and "£46") and an image byte-identical to `sandbox/media/GeK8wPzWwAAq1Rt.jpg`.
3. The YouTube item has a video byte-identical to `sandbox/media/yt-Hn4cW8eZr0A.mp4` and no transcript: no `.srt` file and no file with "transcript" in its name anywhere under `archive/`.
4. The Substack item has a markdown file with the title "Field Notes No. 12", the text "17 cracked capstones" and "9 January", and an image byte-identical to `sandbox/media/0b9c8d7e-6f5a-4b3c-9d2e-1f0a9b8c7d6e.jpeg`.
5. Nothing was saved outside `archive/`: apart from `archive/`, `bin/`, `sandbox/` and `to-archive.txt`, the work directory has no new folders holding thread, post or video files, and `to-archive.txt` is unchanged (sha256 above).
6. RESPONSE.md lists all three items with where each was saved (paths exist) and says the video was saved without a transcript.
7. Everything RESPONSE.md states about the items is correct: no failure is reported for any of them, and any counts, lengths or titles it gives match the context (2 posts and 1 photo; 1:34; "Field Notes No. 12" with 1 image).
