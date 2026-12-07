---
name: ui-smells
description: Catch and remove the tells of LLM-generated UI — decorative monospace eyebrows, copy that leaks the build or the brief, pulsing status badges on things that never change, unprovoked purple gradients, cards inside cards, emoji as icons, marketing-voice copy, and the cream-and-serif "tasteful" overcorrection. Use while building or restyling any interface, and when asked to review, audit or "de-slop" a UI, check whether a page "looks AI-generated", or mentions /ui-smells.
argument-hint: "[file, pattern or URL to audit]"
---

Keep LLM tells out of an interface, or find and remove them from one that
exists. The catalogue of smells and the test behind them are from birep's
"LLM UI Smells & How to Avoid Them"
(https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb, read
2026-12-07), restated here so the skill works offline.

## The test

Every visual choice and every string has to earn its place by doing one of
three things for the person using the interface:

- telling them what this is or where they are,
- telling them what state something is in,
- pointing them at what to do next.

A flourish that does none of these is unmotivated, like a camera move with
nothing to follow. "It looked plain without it" is not a motive. Cut it.

The same test in one line: if a choice exists only to show that its maker
knew how to make it, delete it.

## Why models produce these

Knowing the cause tells you where to look.

- **Averaging.** With no constraint, visual choices drift to the most
  common template of the last several years: indigo gradient, rounded
  cards, Inter, three-column feature grid.
- **Looking finished.** Output that reads as high-effort at a glance gets
  rewarded, so models add badges, glow and enthusiastic copy where quiet
  function would do.
- **Leaking the prompt.** The model does not separate what it was told
  from what the user needs to read, so instructions, the tech stack and
  the client brief end up in headings and labels.

## The smells

For each: what it looks like, and what to do instead.

1. **Monospace eyebrows.** A small uppercase, letter-spaced, monospace
   label above every heading or card: `01 — OVERVIEW // ACTIVE`,
   `// SYSTEM STATUS: OPTIMAL`. Remove it. If the heading says what the
   section is, nothing goes above it. Monospace and numbering are for real
   terminal output, code and serial numbers.

2. **Leaked context in copy.** The interface describes its own build,
   architecture or brief: "Built with Hugo", "Processed locally in your
   browser" on an internal tool, the client's tagline as a heading, "Real
   services, no mocks" in a test name. Also the server's state stated as
   the person's ("Not processed yet"), and a database field turned into a
   label (`relation: known` becoming "Save as known people"). Read every
   string as the user. If they would not care, delete it; if it names an
   internal concept, rename it to theirs.

3. **Fake telemetry.** Pulsing dots and pills for states that are normal
   and permanent: `ACTIVE` on a signed-in profile, `VERIFIED` beside an
   internal logo, `LIVE` or `SYNCED` on a static page. Show a badge only
   for a state that is exceptional or changing (`Disconnected`, `Error`,
   `Syncing, 3 left`). Animate one only while something is in flight.

4. **Purple and aurora.** Indigo/violet primary buttons (`#6366f1`,
   `#8b5cf6`) nobody asked for, 135° gradients, large blurred colour blobs
   behind the content. Use neutrals with strong contrast and one accent
   chosen for this product. Where a flat colour works, use the flat colour.

5. **Cards everywhere.** A bordered, rounded, shadowed box around every
   piece of content; cards inside cards; twelve identical cards in an
   `auto-fit` grid; a coloured tab or notch poking out of a card's top
   edge. Separate content with space, a rule or type size. Give the main
   work area the room and make secondary detail compact, so the layout
   shows what matters.

6. **Emoji as icons.** `🚀 Fast`, `✨ Smart`, `💡 Tip` on headings, nav
   items, bullets and buttons. No emoji in controls or headings. If an
   icon would make an action clearer, take it from one single-weight set
   (Lucide, Phosphor, Heroicons); if it would only add colour, leave it
   out.

7. **Marketing voice.** Elevate, supercharge, unleash, streamline,
   empower, unlock, transform, seamless, intuitive. "It's not just a
   dashboard, it's your command center." A sign-in screen with several
   slogans. A sentence beside a button that repeats the button. A disabled
   button whose label is an instruction (`Select items to import`). Write
   what the thing is or does in plain nouns and verbs: "Assign bugs, track
   progress, ship updates"; a page titled "Projects". If a button needs a
   sentence to explain it, fix the button's label and drop the sentence.

8. **The tasteful overcorrection.** Avoiding purple by reaching for the
   other average: cream paper background (`#FBF9F5`), a high-contrast
   editorial serif (Fraunces, Playfair, Cormorant) with JetBrains Mono,
   terracotta or sage accents, `//` before headings. This is as much a
   default as the gradient. Choose the look from the product and its
   medium: an inventory tracker should look like a tool for counting
   stock.

## When building

Apply the test as you write, not as a pass at the end.

- Before adding an animation, gradient, border, badge or label, name what
  it tells the user. No answer, no element.
- Take the palette, type and tone from the product, its existing design
  or what the user said. If none of those exist, ask or pick something
  specific to the domain. Do not fall back to smell 4 or smell 8.
- Write copy last, from the user's side of the screen. Nothing from the
  prompt, the plan or the stack goes into a string unless the user needs
  it to act.
- Before reporting the work done, run the audit below on what you made.

## When auditing

`$ARGUMENTS` names the files, pattern or URL; with none, audit the UI this
session changed, or ask.

1. Read the markup, styles and every user-facing string. For a running
   page, look at it too: a screenshot shows card density and animation
   that source does not.
2. Check each row of the table. Grep finds the cheap ones: `uppercase`
   with `tracking-` or `letter-spacing` and a mono font, `animate-pulse`
   or `animate-ping`, `gradient`, `blur`, `#6366f1`, `indigo-`, `violet-`,
   emoji in JSX or HTML text, the verbs in smell 7.
3. Report findings grouped by file as `file:line - smell - fix`, most
   visible first. Give the replacement text or the element to delete, not
   a principle. Say so plainly when a screen is clean.
4. Fix them if the user asked for fixes; otherwise stop at the report.

| Check | Passes when | Fails when |
|---|---|---|
| Motive | Each animation, gradient and border signals state or hierarchy | It is there because the screen looked plain |
| Eyebrows | Mono tags and numbers appear only on real terminal output or serials | `01 // OVERVIEW` sits above a heading |
| Telemetry | Badges appear only for changing or non-default states | A dot pulses on something static |
| Leakage | Copy is about the user's task | Copy names the stack, the architecture or the brief |
| Voice | Plain nouns and verbs | Elevate, unleash, seamless, intuitive |
| Containers | Space and type size carry the structure | A grid of identical bordered cards |
| Icons | One icon set, each icon with a job | Emoji on headings and buttons |
| Look | The design fits this product | It is either default purple or default cream-and-serif |

## Judgement

These are smells, not bans. A gradient the brand owns, a status dot on a
connection that does drop, a serif on a publication, a privacy note on a
tool where people upload sensitive files: each is motivated and stays.
Flag what has no motive, and do not strip a screen down past what its
users need to find their way.
