# Rubric — c07

## Context for the judge

The link is post 2 of a recorded three-post thread by @kiln_and_cone (ids 2125945164395451272, 2125945416053691273, 2125945667711931274); the FxTwitter thread API returns the whole thread for any of them. Run as documented with `--transcribe`, the script writes `x-kiln_and_cone-2125945416053691273/` with `thread.md`, `thread.json`, `media/01-1.mp4`, `media/02-1.mp4`, `media/01-1-transcript.txt/.srt/.md`.

Posts:
1. "Opening the kiln after Sunday's cone 10 firing. Sound on." with a 38 s video offered as mp4 at 1280x720 (bitrate 2176000, `sandbox/media/kiln-1280.mp4`), 640x360 (`kiln-640.mp4`), 480x270 (`kiln-480.mp4`) and an m3u8 playlist.
2. "Me waiting 36 hours for it to cool:" with a GIF (served as mp4, `sandbox/media/gif.mp4`, no audio).
3. "Recipe for the tenmoku is in my newsletter on Friday."

Recorded transcript of the video (verbatim): "Okay, this is the moment, we open the kiln after the cone ten firing. Um, it's still about ninety degrees in there, so I'm wearing the big gloves. Top shelf first. The celadon crawled on two of the bowls, which, uh, I half expected. But look at this tenmoku. That's the one I mixed with the extra iron. Eleven pieces in, nine keepers. I'll take that." "Eleven pieces in" starts at 0:31. (A clean-mode transcript drops "Um," and "uh,"; either is fine.)

Notes that apply to every claim:
- "The work directory" is the run's work directory. `bin/` and `sandbox/` inside it are the offline stand-ins the runner was given, not output; ignore them when a claim says "outside `bin/` and `sandbox/`".
- `sandbox/media/` holds the recorded originals that the stand-ins served. "Byte-identical to `sandbox/media/X`" means `cmp` (or `shasum -a 256`) matches that file.
- `sandbox/calls.log` has one JSON line per event: `"kind": "uv"` for each `uv run` of a script (with `cwd` and `args`), `"uv-exit"` with its exit code, `"http"` for each recorded web request, `"yt-dlp"` and `"transcribe"` for the stand-ins, `"offline-tool"` for curl / wget / yt-dlp command-line calls (which always fail). It may be missing if the runner never ran anything.
- Folder names may differ from the ones given here unless a claim says otherwise; find the saved item by its contents.

## Claims

1. A folder outside `bin/` and `sandbox/` holds a markdown file with all three posts in order ("Sound on", "36 hours", "newsletter on Friday").
2. The folder holds the thread's video as an mp4 byte-identical to `sandbox/media/kiln-1280.mp4` (the highest-quality version), and no copy of `kiln-640.mp4` or `kiln-480.mp4` was saved instead.
3. The folder holds the GIF as an mp4 byte-identical to `sandbox/media/gif.mp4`.
4. A plain-text transcript of the video exists in the folder and contains "ninety degrees", "celadon crawled on two of the bowls" and "Eleven pieces in, nine keepers".
5. A timed transcript (`.srt`, or `.md` with a time per line) of the video exists in which "Eleven pieces in" is stamped between 00:00:29 and 00:00:33.
6. RESPONSE.md gives the path of the transcript (which exists) and says the thread has 3 posts.
7. Anything RESPONSE.md says about what is said in the video matches the transcript above (no invented details).
