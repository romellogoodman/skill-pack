I'm in {WORKDIR}/loom-bisect/src/render. loom-bisect is a throwaway worktree of loom that I made for bisecting, and it's sitting on the commit bisect landed on. Save these findings to my desktop before I delete the worktree:

## Hatching regression: bisect result

Fine hatching in SVG exports started rendering as solid grey fills in 0.7. Bisecting between 0.6.2 (good) and main (bad) points at one commit:

`fc60bfe` Keep hairline strokes at least 1px

That commit changed `stroke_width()` in `src/render/stroke.py` from `width * scale` to `max(width * scale, 1)`. The intent was to stop hairlines vanishing when a scene is zoomed out. The side effect is that hatching drawn at 0.25 px, which relies on lines thinner than a pixel to read as a light tone, is now drawn at 1 px, so a hatch pattern with 2 px spacing covers half the area instead of an eighth.

What I checked:

- Scene `hatch-test.svg` at scale 1.0: 0.25 px lines before the commit, 1 px after.
- Scene `map-overview.svg` at scale 0.1: hairlines visible after the commit, invisible before. So the original bug was real.
- The commit after it (rounding to whole pixels) makes no difference to either scene.

Suggested fix: apply the 1 px floor only to strokes flagged as hairlines (`stroke.hairline = True`), not to every stroke. That keeps the zoom-out fix and gives hatching its sub-pixel widths back.
