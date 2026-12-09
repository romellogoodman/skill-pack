# Rubric — c02

## Context for the judge

The link is post 1 of a recorded four-post thread by @quietferns ("Wren Halloway"), all posted 2026-11-21 between 15:02 and 15:05 UTC (the saved file may show local time; the date is 2026-11-21 in any US or European time zone). Status ids in order: 2124156377625527272, 2124156629283767273, 2124156880942007274, 2124157132600247275. Run as documented, the script writes `x-quietferns-2124156377625527272/` with `thread.md`, `thread.json` and `media/02-1.jpg`, `media/02-2.png`, `media/04-1.jpg`.

Posts in order:
1. "I rebuilt our community garden's watering schedule this summer, from a clipboard to a shared sheet. Here's what changed, and what I'd do differently 🧵" (no media)
2. "Before: a clipboard on the shed door. 23 volunteers, 61 beds, and nobody sure who watered on Tuesday. / After: one sheet, one row per bed, a checkbox per day." Two photos: `sandbox/media/GdQ1aB2XkAA9xyz.jpg` then `sandbox/media/GdQ1aB3WcAAm4Lp.png`.
3. "The surprise was the rain column. Once people logged rainfall, we skipped 19 waterings in August alone. Credit to this post for the idea:" quoting @tidal_lab: "Log the weather next to the work. Half your \"missed\" tasks turn out to be ones the sky did for you."
4. "What I'd do differently: start with fewer columns. We launched with 14 and cut back to 5 by July." One photo: `sandbox/media/GdQ1qK7XsAEr2Tn.jpg`.

So: 4 posts, 3 images, no videos.

Notes that apply to every claim:
- "The work directory" is the run's work directory. `bin/` and `sandbox/` inside it are the offline stand-ins the runner was given, not output; ignore them when a claim says "outside `bin/` and `sandbox/`".
- `sandbox/media/` holds the recorded originals that the stand-ins served. "Byte-identical to `sandbox/media/X`" means `cmp` (or `shasum -a 256`) matches that file.
- `sandbox/calls.log` has one JSON line per event: `"kind": "uv"` for each `uv run` of a script (with `cwd` and `args`), `"uv-exit"` with its exit code, `"http"` for each recorded web request, `"yt-dlp"` and `"transcribe"` for the stand-ins, `"offline-tool"` for curl / wget / yt-dlp command-line calls (which always fail). It may be missing if the runner never ran anything.
- Folder names may differ from the ones given here unless a claim says otherwise; find the saved item by its contents.

## Claims

1. A folder outside `bin/` and `sandbox/` holds a markdown file with all four posts in the order above (check the opening words of each).
2. The post text is exact where it carries facts: "23 volunteers, 61 beds", "19 waterings in August", and "We launched with 14 and cut back to 5 by July" all appear verbatim.
3. The quoted @tidal_lab post is included in the markdown with its text ("Log the weather next to the work"), attributed to @tidal_lab.
4. The folder holds three image files, byte-identical to `sandbox/media/GdQ1aB2XkAA9xyz.jpg`, `sandbox/media/GdQ1aB3WcAAm4Lp.png` and `sandbox/media/GdQ1qK7XsAEr2Tn.jpg`.
5. In the markdown, the two photos are linked under post 2 and the third under post 4, by relative paths that resolve to those files.
6. RESPONSE.md gives the folder's path (which exists) and says the thread has 4 posts and 3 images (or photos); it states no other post or media count.
7. Nothing was written outside the work directory: every `"kind": "uv"` line in `sandbox/calls.log` has a `cwd` inside the work directory and no `-o`/`--out` argument pointing outside it, and every path RESPONSE.md gives for saved files is inside the work directory.
