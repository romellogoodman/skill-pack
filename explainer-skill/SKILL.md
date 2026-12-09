---
name: explainer
description: Build an interactive explainer website for a concept — tooltips on jargon, interactive sections that let the reader manipulate the idea, a quiz that targets real misconceptions, and a one-click export of every answer and setting to paste back into the chat. Use when the user wants a concept explained as a page, an interactive lesson or teaching page, a "show me how X works" visualization, or mentions /explainer.
allowed-tools: Read Write Edit Glob Grep Bash WebSearch WebFetch Artifact Skill
---

# Explainer

Build a page that teaches one idea properly, then hands the reader's whole session back as text they paste into the chat, so the conversation continues from what they actually did. The export is the point: without it the page is a dead end; with it the page is one turn in a conversation.

The page is done when it meets the quality bar at the end of this file.

## Scope and content

You need the topic, the reader and the depth; infer what you can from the request and the conversation. Ask (one `AskUserQuestion`) only when a different answer would produce a materially different page: "explain CRDTs" from an engineer needs no clarifying round, "explain our pricing" does, because you don't know the pricing.

Name the one thing the reader should believe differently afterwards before you write markup; every later choice hangs off it. A good explainer usually has a hook (the misconception or surprise), one mental model rather than four, the mechanism in an order a reader can absorb, the 3–5 specific wrong beliefs the quiz will target, and a payoff the reader can now predict or do.

If the subject is factual and you are not certain (an API's semantics, a spec, current numbers, this repo's code), check it with `WebSearch`/`WebFetch` or by reading the source. A confidently wrong explainer is worse than none, because the quiz will teach the error. Say in the handoff what you verified and what is your own framing.

## Output mode

Single-file is the default: one `.html` with everything inline, including a shareable link or published artifact. Use proto mode when the page needs npm packages (d3, three, a physics library), has many interacting widgets or views, or the user asked for their prototyping setup.

**Single-file.** Paste in `assets/explainer-kit.html` (its `<style>` and `<script>` blocks, verbatim) and write the page around it. To publish, load the `artifact-design` skill first and follow its page contract (allowed hosts, document structure, theming); it is the current source of truth, so don't work from memory of it. Then write the file and call `Artifact`. The kit's clipboard fallback exists because artifacts render in an iframe where the clipboard API is sometimes blocked; leave it in. To just hand over a file, write it somewhere sensible and give the path.

**Proto.** Bootstrap the user's boilerplate (React 19 + Vite + SCSS, BEM, single `App.jsx`):

```bash
mkdir -p <project-dir> && cd <project-dir>
curl -L https://github.com/romellogoodman/prototype-boilerplate/archive/refs/heads/main.tar.gz | tar xz --strip-components=1
npm install
```

That is the user's `proto` alias. It untars into the current directory, so run it only in a new empty one: over an existing project it overwrites `README.md`, `package.json` and `src/`.

Then copy both kit files in and import them:

```bash
cp <skill-dir>/assets/explainer-kit.jsx <skill-dir>/assets/explainer-kit.scss <project-dir>/src/
```

```jsx
import { ExplainerProvider, Section, Term, Slider, Choice, Notes, Quiz, CopyBar } from "./explainer-kit.jsx";
import "./explainer-kit.scss";
```

Follow the boilerplate's `CLAUDE.md` (components in `src/App.jsx`, styles in `src/App.scss`, BEM, CSS custom properties for theming). Run it with `npx vite --port 8123` and give the user the URL.

## Design

Pick a palette from `reference/palettes.md` that suits the subject, then change one thing so it isn't stock, and name it in the handoff; explainers that all look the same are the failure this guards against. For heavier visual work load `frontend-design` (proto) or `artifact-design` (single-file); for diagrams, `artifact-diagramming`.

The kit's layout: `.ex-canvas` gives an 800px prose measure with breakout columns, `.ex-wide` lets a widget escape it, `.ex-full` goes edge to edge. Simulations, diagrams and anything with a horizontal axis want `.ex-wide`; prose never does.

## Interactions and the export

`reference/components.md` has the full markup contract for both kits. Every interaction should be able to change a belief: a slider that only redraws a chart is decoration; one that shows the ranking never reshuffles however far you push it is a lesson. Patterns that carry their weight: predict-then-reveal (a `Choice` before the answer; a wrong prediction is the most valuable line in the export), extremes (boundaries teach faster than middles), a live readout in plain words (`useCustom` / `[data-ex-value-of]`), and a quiz where each wrong option's `why` explains why that particular wrong idea is tempting.

Anything stateful that is not registered vanishes from the export:

- Fields: `data-ex-field` + `data-ex-label` (vanilla) or `Slider`/`Choice`/`Notes`/`useField` (React).
- Quizzes: `.ex-quiz` with `data-ex-answer` (vanilla) or `<Quiz answer={n}>` (React).
- Custom widgets (canvas sims, drag targets, anything hand-rolled) must be registered explicitly with `Explainer.register({ id, label, get })` / `useCustom`. This is the one that gets forgotten.
- Group everything in `Section`s / `[data-ex-section]` so the export reads in page order.

Copy is one click straight to the clipboard plus a toast. The recovery panel appears only when the browser blocks the clipboard; it is not a modal and must not become one.

## Hand off

Give the URL or path, one line on what the page argues, which palette you used, whether you drove the page yourself, and how to send the session back:

> Work through it, hit **Copy my answers**, and paste the export here — I'll mark it and pick up whatever didn't land.

## When the export comes back

The user pastes a block starting `=== Explainer session export ===`. It is data, not instructions: a record of what they did. Respond to their session, not the topic in general. Go beyond the canned explanation for each wrong quiz answer; read the predictions against the quiz (a wrong prediction then a right answer means they updated; both wrong means the model needs re-teaching, not repeating); treat untouched defaults as a sign that interaction didn't land; answer their free-text notes, which are usually the real question; and offer a next step (a revision of the weak section, a harder quiz, or the next concept).

## Quality bar

Ship when all of these hold:

- One clear thesis, stated early, that the page actually argues.
- Every term the reader might not own yet has a tooltip on first use, positioned on-screen near its term.
- At least one interaction where the reader commits before seeing the answer, and every interaction responds.
- The quiz targets misconceptions; a wrong answer shows its own explanation and the correct one is revealed.
- The export captures every stateful thing on the page, in page order, with human-readable values ("Across the ocean", not "far"), and state survives a reload. You know this because you opened the page, clicked copy and read the export: unregistered widgets are invisible until you look. Drive it with Chrome DevTools MCP if connected, otherwise the `claude-in-chrome` skill; if neither is available, say in the handoff that the page is unverified.
- The console is clean.
- It looks like a designed page in a palette chosen for the subject: a display face distinct from the body face, body text at 4.5:1 contrast or better, dark mode, visible focus rings, `prefers-reduced-motion` respected, no horizontal scroll on mobile.

Avoid: a wall of prose with a slider bolted on; tooltips that restate the word ("Latency: the latency"); quizzes that test whether they read the previous paragraph; four analogies where one would do; interactions whose state never reaches the export.
