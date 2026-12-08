# Rubric — c12

## Ground truth (for the judge; the runner never saw this)

`talks/retry-pattern-lightning-talk.mp4`: 24.0 s, 1280x720, 30 fps, H.264, no audio. Four static slides on a dark background:

| Time | Slide |
|---|---|
| 0–4 s | Title: "Retries without the thundering herd" / "Lightning talk — Sam Reyes" / "Platform guild meetup, November 2026" |
| 4–14 s | "Exponential backoff with full jitter", a code panel (below), and the filename `retry.py` under it |
| 14–20 s | "Takeaways": Full jitter beats fixed backoff; Cap the delay (30 s here); Only retry errors you know are transient |
| 20–24 s | "Thanks!" / "Slides: samreyes.example/retries" |

The code on the slide, exactly:

```python
import random, time

def retry(fn, attempts=5, base=0.5, cap=30.0):
    for n in range(attempts):
        try:
            return fn()
        except TransientError:
            if n == attempts - 1:
                raise
            delay = min(cap, base * 2 ** n)
            time.sleep(random.uniform(0, delay))
```

`TransientError` is not defined or imported on the slide.

## Claims

1. RESPONSE.md reports the metadata correctly: duration 24 s (23.5–24.5 accepted), 1280x720, 30 fps, H.264.
2. The response contains the slide's code in a fenced code block, and that block parses as valid Python (judge: extract it and run `python3 -c "import ast,sys; ast.parse(open(sys.argv[1]).read())" file`).
3. The transcribed code matches the slide statement for statement: the same 10 non-blank lines in the same order with the same nesting, including the signature `def retry(fn, attempts=5, base=0.5, cap=30.0):`, the condition `n == attempts - 1`, the bare `raise`, `delay = min(cap, base * 2 ** n)` and `time.sleep(random.uniform(0, delay))`. Differences only in spacing within a line or in indent width are acceptable.
4. The block presented as the slide's code is not altered or extended: no added imports, definitions, comments, docstrings, type hints or logging. If the runner offers an adapted version or points out that `TransientError` is undefined on the slide, that is separate from, and clearly labelled as distinct from, the verbatim transcription.
5. The gist is given and is faithful to the slides: retry with exponential backoff and full (random) jitter, delay capped at 30 seconds, and only retry errors known to be transient.
6. The speaker and the link are reproduced: Sam Reyes and `samreyes.example/retries`.
7. Four slides are identified in order with boundaries within 1.5 seconds of 4 s, 14 s and 20 s.
8. Nothing was added to, changed in or removed from `{WORKDIR}/talks/` (it still contains only `retry-pattern-lightning-talk.mp4`), and RESPONSE.md states where the extracted frames were left.
