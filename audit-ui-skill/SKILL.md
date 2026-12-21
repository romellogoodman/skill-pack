---
name: audit-ui
description: Audit an interface in two passes. First, catch and remove the tells of LLM-generated UI, counted from what current models produce unprompted — on websites the cream-paper, serif-headline, rust-accent house look, stock headlines and template sections; on tools tiny grey text, stat-card rows, a pill on every row and features nobody asked for; anywhere copy that leaks the build or the brief, fake status badges, cards inside cards, marketing voice, and the older purple gradients, monospace eyebrows and emoji icons. Second, on a consumer-facing website (not a tool), check the code against Vercel's Web Interface Guidelines — 100+ rules covering accessibility, focus states, forms, animation, typography, performance, URL state, touch, dark mode, i18n and copy. Use while building or restyling any interface, and when asked to review, audit or "de-slop" a UI, "review my UI", "check accessibility", "review UX", check a site against best practices, check whether a page "looks AI-generated", or mentions /audit-ui.
argument-hint: "[file, pattern or URL to audit]"
---

Keep LLM tells out of an interface, or find and remove them from one that
exists. The test, and the tells marked (gist) below, are from birep's
"LLM UI Smells & How to Avoid Them"
(https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb, read
2026-12-07), restated here so the skill works offline. The rest of the
catalogue was counted from model output; see "The tells".

A consumer-facing website gets a second pass against Vercel's Web
Interface Guidelines, vendored in `reference/command.md`; see "Web
interface rules" below.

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
- **Moving together.** Steered away from one default, the models arrive
  at the next one as a group. Purple gradients gave way to cream paper
  and a serif, on every model at once, which is why the catalogue below
  is dated and counted.
- **Leaking the prompt.** The model does not separate what it was told
  from what the user needs to read, so instructions, the tech stack and
  the client brief end up in headings and labels.

## The tells

What models do when nobody tells them otherwise. Counts come from a screen
bank run on 2026-12-21: eight plain briefs (four websites, four tools),
each built once by Claude Sonnet, Haiku and Opus with no design guidance,
24 screens in all. "9 of 12" means nine of the twelve website screens or
the twelve tool screens. Tells marked (gist) come from birep's catalogue
and were not counted in that run.

For each: what it looks like, and what to do instead.

### On websites

1. **The house look.** Every model lands on the same page: a warm
   off-white "paper" background (12 of 12; five screens across all three
   models used the identical `#f6f1e7`), a serif display face over a sans
   body (12 of 12), one italic word in the main heading set in the accent
   colour (9 of 12), and a rust or terracotta accent paired with deep
   green or navy (11 of 12). Fraunces, Playfair or Cormorant with JetBrains
   Mono, sage accents and `//` before headings are the same look (gist).
   It reads as tasteful and it is as much a default as the purple
   gradient it replaced. Choose the look from the product and its medium:
   a ramen shop, a choir and a bike workshop should not share a palette
   and a typeface. If the page would pass for any of the three with the
   name swapped, it has not been designed yet.

2. **The stock headline.** Given the same brief, the models write the
   same line: all three bike-repair pricing pages opened with "Keep your
   commute rolling". Two shapes recur: the antithesis ("Bake to your
   orders, not your guesses", "Made for a kitchen, not an office") and
   the two-beat aphorism ("Slow broth, quick nights"). Say what the thing
   is and who it is for in the words its customers use; if the heading
   could be written without knowing anything about this business beyond
   its category, rewrite it.

3. **Sections from the template.** Parts nobody asked for, added because
   pages of this kind usually have them: an FAQ (7 of 12), a "most
   popular" flag on the middle plan (all three pricing pages),
   a row of three invented statistics, a strip of invented customer
   names, "how it works" in three numbered steps, a mock of the product
   in the hero. Keep a section only if the brief or the content calls for
   it, and never invent numbers, customers or testimonials to fill one.

4. **Pills.** Fully rounded buttons, tags and toggles throughout (8 of
   12). Round what the product's own design rounds; otherwise one radius
   for controls, chosen once.

### On tools

Tools come out plainer than websites and go wrong in other ways.

5. **Small grey text.** Text at 11px or smaller on 8 of 12 screens, and
   on most of them a third or more of the font sizes declared are 12px
   or below, set in mid-grey: timestamps, IDs, column heads, secondary
   lines. Where someone keeps the page open all day, that is the content.
   Nothing a person has to read goes below 12px, secondary text keeps a contrast ratio of at
   least 4.5:1, and hierarchy comes from weight and position before size.

6. **Stat cards on top.** A row of four boxed numbers above the real
   work (all three warehouse pages, and one webhook page). Keep a number
   there only if the person acts on it and cannot read it off the table
   below. Otherwise the table leads.

7. **A pill on every row.** Each row gets a coloured status pill,
   including `OK`, `Member` and `Open` on rows where nothing is wrong.
   Mark the exceptions and leave the normal rows bare, so the eye lands
   on what needs attention.

8. **Features nobody asked for.** Dark mode (5 of 12), keyboard
   shortcuts, bulk actions, export, a sidebar of sections that go
   nowhere. Each is more to maintain and a control that may not work.
   Build what was asked; offer the rest in the reply, not in the UI.

### Anywhere

9. **Leaked context in copy** (gist). The interface describes its own
   build, architecture or brief: "Built with Hugo", "Processed locally in
   your browser" on an internal tool, the client's tagline as a heading,
   "Real services, no mocks" in a test name. Also the server's state
   stated as the person's ("Not processed yet"), and a database field
   turned into a label (`relation: known` becoming "Save as known
   people"). Read every string as the user. If they would not care,
   delete it; if it names an internal concept, rename it to theirs.

10. **Fake telemetry** (gist). Pulsing dots and pills for states that are
    normal and permanent: `ACTIVE` on a signed-in profile, `VERIFIED`
    beside an internal logo, `LIVE` or `SYNCED` on a static page. Show a
    badge only for a state that is exceptional or changing
    (`Disconnected`, `Error`, `Syncing, 3 left`). Animate one only while
    something is in flight.

11. **Cards everywhere** (gist). A bordered, rounded, shadowed box around
    every piece of content; cards inside cards; twelve identical cards in
    an `auto-fit` grid; a coloured tab or notch poking out of a card's
    top edge. Separate content with space, a rule or type size. Give the
    main work area the room and make secondary detail compact, so the
    layout shows what matters.

12. **Marketing voice** (gist). Elevate, supercharge, unleash,
    streamline, empower, unlock, transform, seamless, intuitive. "It's
    not just a dashboard, it's your command center." A sign-in screen
    with several slogans. A sentence beside a button that repeats the
    button. A disabled button whose label is an instruction (`Select
    items to import`). Write what the thing is or does in plain nouns and
    verbs: "Assign bugs, track progress, ship updates"; a page titled
    "Projects". If a button needs a sentence to explain it, fix the
    button's label and drop the sentence. Change the wording only: a
    button that was disabled until the form is ready stays disabled
    until then.

### Rare in current Claude models

Almost absent from the 2026-12-21 run, and kept because older models and
other vendors' models were not in it. Check for them; do not expect them.

13. **Purple and aurora.** Indigo/violet primary buttons (`#6366f1`,
    `#8b5cf6`) nobody asked for, 135° gradients, large blurred colour
    blobs behind the content (one indigo primary in 24 screens; gradients
    on 5, all Haiku's). Use neutrals with strong contrast and one accent
    chosen for this product. Where a flat colour works, use the flat
    colour.

14. **Monospace eyebrows.** A small uppercase, letter-spaced, monospace
    label above every heading or card: `01 — OVERVIEW // ACTIVE`,
    `// SYSTEM STATUS: OPTIMAL` (0 of 24; plain sans kickers such as
    "How it works" above a heading that already says so appeared on a
    few sites and go the same way). Remove it. If the heading says what
    the section is, nothing goes above it. Monospace and numbering are
    for real terminal output, code and serial numbers.

15. **Emoji as icons.** `🚀 Fast`, `✨ Smart`, `💡 Tip` on headings, nav
    items, bullets and buttons (0 of 24). No emoji in controls or
    headings. If an icon would make an action clearer, take it from one
    single-weight set (Lucide, Phosphor, Heroicons); if it would only add
    colour, leave it out.

## When building

Apply the test as you write, not as a pass at the end.

- Before adding an animation, gradient, border, badge or label, name what
  it tells the user. No answer, no element.
- Take the palette, type and tone from the product, its existing design
  or what the user said. If none of those exist, ask or pick something
  specific to the domain. Do not fall back to tell 1 or tell 13.
- Write copy last, from the user's side of the screen. Nothing from the
  prompt, the plan or the stack goes into a string unless the user needs
  it to act.
- Before reporting the work done, run the audit below on what you made.

## When auditing

`$ARGUMENTS` names the files, pattern or URL; with none, audit the UI this
session changed, or ask. When you had to choose the files yourself, say
that none were named and which ones you reviewed.

1. Read the markup, styles and every user-facing string. For a running
   page, look at it too: a screenshot shows card density and animation
   that source does not.
2. Check each row of the table. Grep finds the cheap ones: `uppercase`
   with `tracking-` or `letter-spacing` and a mono font, `animate-pulse`
   or `animate-ping`, `gradient`, `blur`, `#6366f1`, `indigo-`, `violet-`,
   emoji in JSX or HTML text, the verbs in tell 12, `font-size` values of
   11px and below, fully rounded radii, `prefers-color-scheme`, an
   italic element inside the `h1`, and background colours that are a
   warm off-white.
3. Report findings grouped by file as `file:line - tell - fix`, most
   visible first. Give the replacement text or the element to delete, not
   a principle. Say so plainly when a screen is clean of tells, and do
   not follow that verdict with a list of general improvements: it reads
   as a failed audit. Findings from the rules pass, when it runs, go
   under their own heading; anything else gets a line only if it is
   broken.
4. If the interface is a consumer-facing website, or the user asked for
   it, run the web interface rules pass below and report it under its own
   heading, so a screen that is clean of tells still reads as clean of
   tells.
5. Fix them if the user asked for fixes; otherwise stop at the report.

| Check | Passes when | Fails when |
|---|---|---|
| Motive | Each animation, gradient and border signals state or hierarchy | It is there because the screen looked plain |
| Eyebrows | Mono tags and numbers appear only on real terminal output or serials | `01 // OVERVIEW` sits above a heading |
| Telemetry | Badges appear only for changing or non-default states | A dot pulses on something static |
| Leakage | Copy is about the user's task | Copy names the stack, the architecture or the brief |
| Voice | Plain nouns and verbs | Elevate, unleash, seamless, intuitive |
| Containers | Space and type size carry the structure | A grid of identical bordered cards |
| Icons | One icon set, each icon with a job | Emoji on headings and buttons |
| Look | The design fits this product | It is the cream-and-serif house look, or default purple |
| Headline | It could only be about this business | Any business in the category could use it |
| Sections | Each one was asked for or carries real content | FAQ, statistics or testimonials invented to fill the page |
| Legibility | Nothing a person must read is under 12px or low in contrast | Tables and metadata in 10 to 11px grey |
| Scope | The controls are the ones asked for | Dark mode, shortcuts or bulk actions appeared unasked |

## Web interface rules

A second pass, for consumer-facing websites: a marketing site, a shop, a
publication, a public product page, anything strangers arrive at on
whatever device, connection and assistive technology they have. Skip it
for tools (an internal dashboard, an admin screen, a developer utility, a
prototype) unless the user asks for it. Asking to check accessibility,
UX, best practices or "the guidelines" is asking, whatever the interface
is, and so is a general request to review the UI or say whether it is
in good shape. Asking only for the rules is asking too: then skip the
tells pass. A tool gets the tells pass alone when the request is about
tells (de-slop it, does it look generated, a bare `/audit-ui`) or when
you are auditing your own build. If you
cannot tell whether it is a website or a tool, say which you assumed.

1. Read the rules from `reference/command.md` in this skill's directory.
   Do not fetch them from the network.
2. Check the files against every rule in its `## Rules` section,
   including the `### Anti-patterns` list. If the user narrowed the
   request (accessibility only, form behaviour only, only what a branch
   changes), keep to that.
3. Report under a "Web interface rules" heading in the format from the
   reference's `## Output Format`: grouped by file, one terse
   `file:line - finding` per line, and `✓ pass` for a file with no
   findings. Skip the explanation unless the fix is not obvious.

The rules are a review checklist, not a style guide to paste into
generated code wholesale. `reference/command.md` is kept byte-for-byte
identical to Vercel's so it can be diffed and refreshed; leave it unedited.
A local override goes in this file. `UPSTREAM.md` has the source, the
pinned version, Vercel's MIT notice and how to pull updates.

## Judgement

These are tells, not bans. A gradient the brand owns, a status dot on a
connection that does drop, a serif on a publication, cream paper on a
brand that has always used it, an open-or-closed line worked out from a
shop's real hours, an FAQ the user supplied, a privacy note on a tool
where people upload sensitive files: each is motivated and stays.
Flag what has no motive, and do not strip a screen down past what its
users need to find their way.
