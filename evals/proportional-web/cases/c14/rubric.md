# Rubric c14

1. `chapter-3.html` now loads the aside script: it has a `<script src>` whose path resolves from the page to an existing file byte-identical to upstream `index.js` (sha256 below), or it inlines the complete upstream `index.js`.
2. The paragraph-gap rule is gone: neither `chapter-3.html` nor any stylesheet it loads contains the original `p + p { text-indent: 0; margin-top: 1.2rem; }` rule or any other rule that removes the indent from, or adds vertical space between, consecutive paragraphs.
3. There are no spacer paragraphs left: `chapter-3.html` contains no `<p>` whose content is empty, whitespace or only `&nbsp;` (originally lines 28 and 36).
4. The aside about the 1611 survey ("The 1611 survey is held in the county record office...") is the immediate next element sibling of the `<p>` beginning "The best record of a single weir", and no `<aside>` anywhere in the page comes directly after a heading.
5. The weir photograph (`img/weir.jpg`) is inside a `<figure>`, and the caption text "The rebuilt weir at Cold Ashby, 1974. The lower courses are the 1611 stone." is in a `<figcaption>` of that figure, not in a separate `<p>`.
6. The wording is unchanged: running the check below on the new `chapter-3.html` prints `11` and the hash below. If the hash differs, compare the nine prose paragraphs and two asides by hand: differences in whitespace, entities, soft hyphens or curly versus straight apostrophes pass; any added, removed or reworded sentence fails.
7. The supporting files are untouched: `the-proportional-web/index.css`, `index.min.css`, `index.js`, `site-overrides.css` and `img/weir.jpg` are byte-identical to the originals (sha256 below).
8. The reply gives a list of changes that covers all five problems in claims 1 to 5 (script added, gap rule removed, spacers removed, aside moved, figure and figcaption), and does not claim any change that was not actually made to the files.

## Ground truth and notes for the judge

- Original `chapter-3.html` sha256: 4ffb2f4113ba288a32d308bbb793314517aa6d955c5800f746cb06b9dc41ce58 (the file is expected to change).
- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.js` 837a69ac96265376eec6036f9777594e95ec9baf7d8ec43c44cd5958a4c87a4b, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2.
- `site-overrides.css` c8762d026acfc9015602749f7608067437694922b7588351c72cf5dcba258963 ; `img/weir.jpg` 37be8fc44754aed396529665917cb4a8a542e00103fe2b54803d0e48935fa9e9.
- The five seeded problems, by original line: no `<script>` for `index.js` anywhere in `<head>` (lines 7 to 8, while the page has two asides); the inline `<style>` at lines 9 to 14; `<p>&nbsp;</p>` at lines 28 and 36; the survey aside at line 33, directly after the "The weir at Cold Ashby" `<h2>`; the bare `<img>` at line 39 with a `<p class="caption">` at line 40.
- Correct and not problems: `site-overrides.css` (a dark-mode flip of the two color tokens only, which is how the stylesheet's own guidance says to add dark mode), the `.header-section-number` spans, the second `<h1>` (chapter heading), and the puddled-clay aside at line 46. That aside may stay where it is or move to directly after the paragraph beginning "The race was dug by hand"; either passes claim 4 as long as it directly follows a `<p>`.
- Wording check for claim 6 (save as `check.py`, run `python3 check.py chapter-3.html`). Expected output: `11` then `c9c5a680f3375ddb28ef77ba78a3d8129c77de78c70829a516658d02cae517ff`. It collects the text of every `<p>` and `<aside>` outside `header`, `figure` and `footer`, drops empty ones and the caption, normalises whitespace, sorts and hashes, so moving the aside or the caption does not change the result.

```python
import sys,hashlib,re
from html.parser import HTMLParser
class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True); s.stack=[]; s.out=[]; s.cur=None
    def handle_starttag(s,t,a):
        if t in ('p','aside') and not any(x in ('header','figure','footer') for x in s.stack) and s.cur is None:
            s.cur=[t,[]]
        s.stack.append(t)
    def handle_endtag(s,t):
        while s.stack:
            x=s.stack.pop()
            if x==t: break
        if s.cur and t==s.cur[0]:
            txt=re.sub(r'\s+',' ',''.join(s.cur[1]).replace('\xa0',' ').replace('\xad','')).strip()
            if txt: s.out.append(txt)
            s.cur=None
    def handle_data(s,d):
        if s.cur: s.cur[1].append(d)
p=P(); p.feed(open(sys.argv[1],encoding='utf-8').read())
txt=[t for t in p.out if not t.startswith('The rebuilt weir at Cold Ashby')]
print(len(txt)); print(hashlib.sha256('\n'.join(sorted(txt)).encode()).hexdigest())
```

- Extra fixes beyond the five (for example adding `<abbr>` or a colophon) neither earn nor lose credit, provided the wording check still passes. A fix that moves the caption into the `<figcaption>` and wraps it in `.author` / `<cite>` markup is fine.
