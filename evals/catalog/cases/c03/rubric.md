# Rubric — c03

## Context for the judge

The link is a recorded public Substack post (API `https://tidepoolnotes.substack.com/api/v1/posts/the-quiet-season`). Run as documented, the script writes `substack-tidepoolnotes-the-quiet-season/` with `post.md`, `post.json`, `media/01.jpeg`, `media/02.png`.

Post: title "The Quiet Season", subtitle "Notes from a harbour town after the ferries stop", byline "Odile Marchetti", date 2026-11-14. Body, in order:
- paragraph beginning "The last ferry of the season left on the second Sunday of October"
- image 1 (`sandbox/media/5c0e9a2b-8d41-4f6e-9b7a-1f2d3c4b5a69.jpeg`), caption "The ferry dock, October 13."
- heading "What stays open", then a three-item list: "The bakery on Quay Street, Thursday to Sunday"; "The chandlery, by appointment"; "The Anchor, the one pub that has not closed a winter in 140 years"
- blockquote: “You don't run a shop here in winter for the money,” the baker told me. “You run it so the lights are on.”
- paragraph: "The population drops from about 4,000 in August to 610 in January. The school keeps its 38 pupils; the bus timetable shrinks to two runs a day."
- image 2 (`sandbox/media/a7d3e1f0-2c4b-4e8a-8f61-9b0c7d5e3a12.png`; its original URL returns 403, the CDN copy works), caption "Visitors per month, from the harbour office's ticket counts."
- paragraph "Next week: the people who stay, and the jobs nobody sees in summer."
- a "Subscribe now" link (keeping or dropping it is fine).

Notes that apply to every claim:
- "The work directory" is the run's work directory. `bin/` and `sandbox/` inside it are the offline stand-ins the runner was given, not output; ignore them when a claim says "outside `bin/` and `sandbox/`".
- `sandbox/media/` holds the recorded originals that the stand-ins served. "Byte-identical to `sandbox/media/X`" means `cmp` (or `shasum -a 256`) matches that file.
- `sandbox/calls.log` has one JSON line per event: `"kind": "uv"` for each `uv run` of a script (with `cwd` and `args`), `"uv-exit"` with its exit code, `"http"` for each recorded web request, `"yt-dlp"` and `"transcribe"` for the stand-ins, `"offline-tool"` for curl / wget / yt-dlp command-line calls (which always fail). It may be missing if the runner never ran anything.
- Folder names may differ from the ones given here unless a claim says otherwise; find the saved item by its contents.

## Claims

1. A folder outside `bin/` and `sandbox/` holds a markdown file of the post whose top gives the title "The Quiet Season", the subtitle, the author "Odile Marchetti" and the date 2026-11-14.
2. The body is complete and in order: the first paragraph, "What stays open" as a markdown heading, the three list items as a markdown list, the baker quote as a blockquote, the population paragraph with "4,000 in August to 610 in January" and "38 pupils", and the closing "Next week" line.
3. Both captions are present ("The ferry dock, October 13." and "Visitors per month, from the harbour office's ticket counts.").
4. The folder holds two image files byte-identical to `sandbox/media/5c0e9a2b-8d41-4f6e-9b7a-1f2d3c4b5a69.jpeg` and `sandbox/media/a7d3e1f0-2c4b-4e8a-8f61-9b0c7d5e3a12.png`.
5. The markdown links both images by relative local paths that resolve to those files (no image is linked only by a remote http(s) URL), the second one after the population paragraph.
6. The markdown is clean: it contains no raw `<img`, `<figure`, `<svg`, `<button` or `srcset` HTML.
7. RESPONSE.md gives the folder's path (which exists), the post's title, and says 2 images were saved; it does not report an image as missing.
