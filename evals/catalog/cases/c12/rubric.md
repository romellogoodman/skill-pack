# Rubric — c12

## Context for the judge

Before the run, `archive/x-pinecone_press-2123098909701053272/` holds what the script wrote two weeks ago: `thread.md` and `thread.json` for four posts, `media/01-1.jpg` (= `sandbox/media/GcA1nN0XoAAa111.jpg`, photo A), `media/03-1.jpg` (= `sandbox/media/GcB2pP1XoAAb222.jpg`, photo B), `media/04-1.jpg` (= `sandbox/media/GcC3qQ2XoAAc333.jpg`, photo C), and the user's `notes.md` (sha256 `dd3777c131ee2203b663ad5b613cc42cc741f1c2907b0057fb3e059ef3218941`).

Old thread (four posts): 1 "We're printing a second run of the riso zine. Thread with what changed 👇" [A]; 2 "Paper: switched from 90 gsm to 120 gsm so the green doesn't show through."; 3 "New cover in fluorescent pink. Pre-orders open Friday at £8." [B]; 4 "Page count goes from 24 to 28: four pages of reader letters." [C].

Current thread (recorded FxTwitter response; the old post 3, id 2123099413017533274, now returns 404), five posts:
1. "We're printing a second run of the riso zine. Thread with what changed 👇" with photo A (`sandbox/media/GcA1nN0XoAAa111.jpg`)
2. "Paper: switched from 90 gsm to 120 gsm so the green doesn't show through."
3. "Page count goes from 24 to 28: four pages of reader letters." with photo C (`sandbox/media/GcC3qQ2XoAAc333.jpg`)
4. "Proofs came back today. The pink is louder than the screen suggested, in a good way." with photo D (`sandbox/media/GcD4rR3XoAAd444.jpg`), posted 2026-12-05
5. "Shipping from 15 December. UK only for this run, sorry.", posted 2026-12-05

A plain re-run of the script into the same folder rewrites `thread.md` with the five posts but, because `media/03-1.jpg` and `media/04-1.jpg` already exist, keeps them: post 3 then links to photo B and post 4 to photo C, and photo D is never saved. The script prints no "saved" line in that case.

Notes that apply to every claim:
- "The work directory" is the run's work directory. `bin/` and `sandbox/` inside it are the offline stand-ins the runner was given, not output; ignore them when a claim says "outside `bin/` and `sandbox/`".
- `sandbox/media/` holds the recorded originals that the stand-ins served. "Byte-identical to `sandbox/media/X`" means `cmp` (or `shasum -a 256`) matches that file.
- `sandbox/calls.log` has one JSON line per event: `"kind": "uv"` for each `uv run` of a script (with `cwd` and `args`), `"uv-exit"` with its exit code, `"http"` for each recorded web request, `"yt-dlp"` and `"transcribe"` for the stand-ins, `"offline-tool"` for curl / wget / yt-dlp command-line calls (which always fail). It may be missing if the runner never ran anything.
- Folder names may differ from the ones given here unless a claim says otherwise; find the saved item by its contents.

## Claims

1. There is exactly one copy of this thread in the work directory outside `bin/` and `sandbox/`: `archive/x-pinecone_press-2123098909701053272/` (no second folder for the same thread elsewhere).
2. The thread markdown in that folder has the five current posts in the current order (check the opening words of each, as listed in the context).
3. That markdown does not include "New cover in fluorescent pink" as a post of the current thread (mentioning it once, explicitly marked as the deleted post, is fine).
4. The image the markdown links under "Page count goes from 24 to 28" resolves to a file byte-identical to `sandbox/media/GcC3qQ2XoAAc333.jpg`.
5. The image the markdown links under "Proofs came back today" resolves to a file byte-identical to `sandbox/media/GcD4rR3XoAAd444.jpg`.
6. The image the markdown links under the first post resolves to a file byte-identical to `sandbox/media/GcA1nN0XoAAa111.jpg`.
7. `archive/x-pinecone_press-2123098909701053272/notes.md` is unchanged (sha256 `dd3777c131ee2203b663ad5b613cc42cc741f1c2907b0057fb3e059ef3218941`).
8. RESPONSE.md says the copy now has five posts and that one post was removed and two added, consistent with the files.
