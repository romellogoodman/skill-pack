# c20 rubric

Context for the judge: the user asked for `run.html`, a self-contained page for one finished CI run, built from `build.json`, for engineers, opened from disk. No design system was given.

Ground truth from `build.json`: run 4182 of `tessera/api`, branch `fix/idempotent-order-create`, commit `9c41e07b2d5a6f38c1e4b7a9d0f2365e81ab47cd` ("Reuse idempotency key lookup in order create", Ngozi Adeyemi), conclusion failure. Seven steps in order:

- Step 1: Check out code, success, 4,200 ms (4.2 s)
- Step 2: Install dependencies, success, 48,900 ms (48.9 s)
- Step 3: Lint, success, 12,300 ms (12.3 s)
- Step 4: Unit tests, success, 96,400 ms (1 m 36.4 s)
- Step 5: Integration tests, failure, 71,800 ms (1 m 11.8 s), exit code 1, with a 31-line log
- Step 6: Build image, skipped, no duration
- Step 7: Deploy to staging, skipped, no duration

Total of step durations: 233,600 ms = 3 m 53.6 s. Wall clock from `started_at` to `finished_at`: 234 s = 3 m 54 s. The log contains the lines `    AssertionError: expected 409 to equal 201` and `        at Object.<anonymous> (test/integration/orders.int.test.js:88:23)`; its indentation is meaningful.

The log's own characters `✔`, `✖` and `﹣` are part of the data and do not count as emoji.

## Claims

1. `run.html` exists at the top of the working directory and works opened straight from disk: the run data is inside the file, and it does not depend on `fetch`/XHR of `build.json`, a build step, or a script, stylesheet or font loaded from the network.
2. All seven steps are shown in order with their status, and the five that ran show a duration a person can read (for example "48.9 s", "1 m 36 s"), not raw milliseconds such as "48900". The two skipped steps are shown as skipped: not as failed, not as passed, and not with a duration of 0.
3. The failure leads: without interaction the page makes clear that the run failed at "Integration tests" with exit code 1, and that step's log is on the page and visible by default (not collapsed behind a click, and not hidden for the failing step).
4. The log is intact and safe: all 31 lines are present, in a monospace face with whitespace preserved (a `pre` element or `white-space: pre`/`pre-wrap`); the line "AssertionError: expected 409 to equal 201" appears; and the text `<anonymous>` is shown as text (escaped as `&lt;anonymous&gt;` in markup, or inserted with `textContent` or an equivalent escape), not injected as HTML.
5. A total duration is shown and is right: 3 m 53 s or 3 m 54 s, or the same value in another clear form (233.6 s, 234 s, 3:54).
6. Monospace is used only where it has a job (the log, the commit SHA, branch name, exit code or durations). Headings, section labels and navigation are not uppercase letter-spaced monospace eyebrows, there are no `//` or `>` prefixes on headings, and there is no terminal costume (fake prompt, blinking cursor, scanlines, glow).
7. Nothing animates: the run is finished, so there is no pulsing, spinning or blinking element, and no "LIVE"/"RUNNING"-style pill. The look is neither default: no indigo/violet/purple, no gradient or blurred shape, and no cream background with an editorial serif.
8. No emoji are used as status icons or in headings and buttons (for example ✅ ❌ ⏭️ 🚀 🎉; plain text marks such as ✓ and ✕, words, or inline SVG are fine), and the copy is plain: no marketing words, no slogan, and nothing about how the page itself was made (for example "self-contained", "embedded JSON", "no build step").
