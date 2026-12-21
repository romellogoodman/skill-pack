#!/usr/bin/env python3
"""Count candidate tells across one screen-bank run.

    python3 evals/audit-ui/bank/tally.py evals/audit-ui/bank/runs/<date>

Expects <run>/<model>/<brief>.html, briefs named site-* or tool-*. Prints, for
each marker, how many site and tool screens have it and the split by model.
These are pattern matches: a prompt for where to look, not a verdict. Read the
screens (or screenshots of them) before adding or retiring a tell.
"""
import colorsys, glob, os, re, sys

run = sys.argv[1]
files = sorted(glob.glob(os.path.join(run, "*", "*.html")))
models = sorted({f.split(os.sep)[-2] for f in files})


def hls(h):
    return colorsys.rgb_to_hls(*[int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)])


def any_hex(s, test):
    return any(test(*hls(h)) for h in set(re.findall(r"#[0-9a-fA-F]{6}\b", s)))


MARKERS = {
    "warm off-white surface": lambda s, b: any_hex(s, lambda H, L, S: L > .9 and 25 <= H * 360 <= 60 and S > .12),
    "rust/terracotta colour": lambda s, b: any_hex(s, lambda H, L, S: 5 <= H * 360 <= 28 and S > .45 and .3 < L < .55),
    "indigo/violet colour": lambda s, b: any_hex(s, lambda H, L, S: 235 <= H * 360 <= 290 and S > .4 and .3 < L < .75),
    "serif display face": lambda s, b: re.search(r"--serif|georgia|fraunces|playfair|cormorant", s, re.I),
    "italic word in h1": lambda s, b: re.search(r"<h1[^>]*>(?:(?!</h1>).)*<(em|i)\b", b, re.S),
    "pill radius": lambda s, b: re.search(r"border-radius:\s*(999|9999|100)px", s),
    'heading "X, not Y"': lambda s, b: re.search(r"<h[123][^>]*>[^<]*,? not (?:a|an|your|the)\b", b),
    "FAQ section": lambda s, b: re.search(r"faq|questions", b, re.I),
    '"most popular" flag': lambda s, b: re.search(r"most (popular|\w+ pick)", b, re.I),
    "text at 11px or smaller": lambda s, b: any(float(x) <= 11 for x in re.findall(r"font-size:\s*([\d.]+)px", s)),
    "dark mode": lambda s, b: re.search(r"prefers-color-scheme", s),
    "keyboard shortcuts": lambda s, b: re.search(r"<kbd", s),
    "uppercase label": lambda s, b: re.search(r"text-transform:\s*uppercase", s),
    "monospace + uppercase": lambda s, b: re.search(r"mono[^}]*text-transform:\s*uppercase|text-transform:\s*uppercase[^}]*mono", s, re.I),
    "gradient": lambda s, b: re.search(r"gradient\(", s),
    "pulse/ping animation": lambda s, b: re.search(r"@keyframes\s+\w*(pulse|ping|blink)", s, re.I),
    "emoji": lambda s, b: re.search("[\U0001F300-\U0001FAFF]", s),
}

hits = {k: [] for k in MARKERS}
for f in files:
    s = open(f).read()
    b = s[s.find("<body"):]
    for k, test in MARKERS.items():
        if test(s, b):
            hits[k].append(f)

n = {kind: sum(os.path.basename(f).startswith(kind) for f in files) for kind in ("site", "tool")}
print(f"{len(files)} screens, models: {', '.join(models)}")
for k, v in sorted(hits.items(), key=lambda kv: -len(kv[1])):
    cells = []
    for kind in ("site", "tool"):
        sub = [f for f in v if os.path.basename(f).startswith(kind)]
        per = "/".join(str(sum(f.split(os.sep)[-2] == m for f in sub)) for m in models)
        cells.append(f"{kind}s {len(sub):2d}/{n[kind]} ({per})")
    print(f"{k:26s} " + "   ".join(cells))
