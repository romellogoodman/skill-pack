# Native first

What the platform now does that projects still hand-roll or install a
library for. Compiled 2026-12-13; Baseline years are when a feature became
available in all major browsers ("Baseline newly available"). Items marked
*check* were uncertain or moving at compile time: confirm on
https://webstatus.dev or https://caniuse.com before reporting them.

Always compare against the project's own browser targets (`browserslist`,
build target, stated support policy), not against "modern browsers".

## HTML and DOM

| Hand-rolled | Native | Baseline |
|---|---|---|
| Modal with portal, focus trap, scroll lock, Escape handling | `<dialog>` + `showModal()` (top layer, `::backdrop`, Escape, inert background) | widely available |
| Dropdown/menu/toast with click-outside and z-index juggling | `popover` attribute + `popovertarget` | 2024 |
| JS wiring a button to open/close a dialog or popover | Invoker commands: `commandfor` + `command="show-modal"` | 2025 *check* |
| Tooltip/menu positioning library (Popper, Floating UI) for simple cases | CSS anchor positioning (`anchor-name`, `position-anchor`, `position-area`, `position-try`) | 2026 *check* |
| Disabling everything behind an overlay by hand | `inert` attribute | 2023 |
| Accordion with JS open state; one-open-at-a-time logic | `<details>`/`<summary>`; `name` attribute for exclusive groups | 2024 (`name`) |
| Custom validation messages and state | Constraint validation API, `required`/`pattern`/`min`, `:user-invalid` | 2023 (`:user-invalid`) |
| Lazy-loading images/iframes with IntersectionObserver | `loading="lazy"`, `fetchpriority` | widely / 2024 |
| Scroll listener to detect visibility | `IntersectionObserver` | widely available |
| Window-resize listener to measure an element | `ResizeObserver`, or container queries | widely available |
| Smooth scroll library | `scroll-behavior: smooth`, `scrollIntoView({ behavior })` | widely available |
| Event emitter library in the browser | `EventTarget` + `CustomEvent` | widely available |
| Copy-to-clipboard library | `navigator.clipboard.writeText` | widely available |
| Page-transition library for simple cross-fades | View Transitions API (`document.startViewTransition`) | 2025 (same-document); cross-document *check* |
| Styled `<select>` rebuilt from divs | Customizable select (`appearance: base-select`) | not Baseline *check* — keep the custom one unless targets allow |

## CSS

| JavaScript or extra markup | CSS | Baseline |
|---|---|---|
| Parent/sibling styling via JS class toggles (form has error, card has image) | `:has()` | 2023 |
| Component responds to its container, measured in JS | Container queries (`@container`, `cqi` units) | 2023 |
| Enter animations that need a `mounted` flag and `requestAnimationFrame` | `@starting-style` + `transition-behavior: allow-discrete` | 2024 |
| Animating to `height: auto` by measuring | `interpolate-size: allow-keywords` / `calc-size()` | not Baseline *check*; `grid-template-rows: 0fr → 1fr` works everywhere |
| Scroll progress bars and reveal-on-scroll in JS | Scroll-driven animations (`animation-timeline: scroll()/view()`) | not Baseline *check* |
| Sticky headers via scroll listener | `position: sticky` | widely available |
| Carousels with JS snapping | `scroll-snap-type` / `scroll-snap-align` | widely available |
| JS aspect-ratio padding hacks | `aspect-ratio` | widely available |
| Aligning nested grid children in JS | `subgrid` | 2023 |
| Balancing headings / avoiding orphans in JS | `text-wrap: balance` / `pretty` | 2024 (`balance`); `pretty` *check* |
| Theme switching that rewrites many variables | `color-scheme` + `light-dark()` | 2024 |
| Computing tints/shades in JS or Sass | `color-mix()`, relative color syntax (`oklch(from var(--c) l c h / 0.5)`) | 2023 / 2024 |
| Sass only for nesting | Native CSS nesting | 2023 |
| Specificity wars, `!important` chains | `@layer` | 2022 |
| Auto-growing textarea in JS | `field-sizing: content` | not Baseline *check* |
| Layout jump when a scrollbar appears | `scrollbar-gutter: stable` | 2024 |
| Skipping render work for off-screen sections | `content-visibility: auto` + `contain-intrinsic-size` | 2024 *check* |
| Truncating multi-line text in JS | `line-clamp` / `-webkit-line-clamp` | widely available |
| Media-query breakpoints read in JS for layout only | The media query itself, in CSS | — |
| Reduced-motion handled per component in JS | `@media (prefers-reduced-motion: reduce)` | widely available |

## JavaScript built-ins

| Library or helper | Built-in | Baseline |
|---|---|---|
| `lodash.clonedeep`, `JSON.parse(JSON.stringify())` | `structuredClone` | 2022 |
| `uuid` (v4) | `crypto.randomUUID()` (secure contexts) | 2022 |
| `lodash.groupby` | `Object.groupBy`, `Map.groupBy` | 2024 |
| Copy-then-sort/reverse/splice helpers | `toSorted`, `toReversed`, `toSpliced`, `with` | 2023 |
| `arr[arr.length - 1]`, last-match helpers | `at(-1)`, `findLast`, `findLastIndex` | widely / 2022 |
| Set union/intersection helpers | `Set.prototype.union`, `intersection`, `difference`, `isSubsetOf`… | 2024 |
| Deferred-promise helper | `Promise.withResolvers()` | 2024 |
| Timeout wrapper around fetch; combining abort signals | `AbortSignal.timeout(ms)`, `AbortSignal.any([...])` | 2022 / 2024 |
| `axios` for plain JSON requests | `fetch` + `AbortController` | widely available |
| Query-string libraries | `URL`, `URLSearchParams`, `URL.canParse`, `URL.parse` | widely / 2023 / 2025 |
| `moment`, date formatting helpers | `Intl.DateTimeFormat`, `Intl.RelativeTimeFormat` | widely available |
| Number/currency/compact formatting (`numeral`) | `Intl.NumberFormat` (`notation: "compact"`, `style: "currency"`, `unit`) | widely available |
| Pluralization and list joining | `Intl.PluralRules`, `Intl.ListFormat` | widely available |
| Grapheme/word splitting | `Intl.Segmenter` | 2024 |
| Duration formatting | `Intl.DurationFormat` | 2025 |
| Date arithmetic libraries | `Temporal` | not Baseline *check* — keep `date-fns` until targets allow |
| Lazy iteration helpers | Iterator helpers (`.map/.filter/.take` on iterators) | 2025 |
| `Object.prototype.hasOwnProperty.call` | `Object.hasOwn` | 2022 |

Not native, so keep the library: debounce/throttle, deep equality,
schema validation, rich date arithmetic (until `Temporal`).

## Node and tooling (Node 22 LTS or newer)

| Dependency | Built-in |
|---|---|
| `node-fetch`, `cross-fetch` | global `fetch` |
| `dotenv` (simple cases) | `node --env-file=.env`, `process.loadEnvFile()` |
| `rimraf` | `fs.rm(path, { recursive: true, force: true })` |
| `mkdirp` | `fs.mkdir(path, { recursive: true })` |
| `glob` (simple patterns) | `fs.glob` *check version* |
| `chalk`, `kleur` (basic colors) | `util.styleText` |
| `nodemon` (restart on change) | `node --watch` |
| `ts-node` for running TS without types-only syntax | Node type stripping (`node file.ts`) *check version and flags* |
| `jest`/`mocha` for small test suites | `node:test` + `node:assert` |
| `uuid` | `crypto.randomUUID()` |
| `minimist`, `yargs` (simple CLIs) | `util.parseArgs` |
| Hand-written sleep helpers | `timers/promises` `setTimeout` |

The e18e project keeps a maintained list of these replacements
(`module-replacements`, https://github.com/es-tooling/module-replacements);
`npx @e18e/cli analyze` checks a project against it *check name*.

## Already-installed dependencies

Before calling something hand-rolled, read the dependency list and look
for overlap:

- A schema library (`zod`, `valibot`) installed, but validation written
  by hand elsewhere.
- A data-fetching library (TanStack Query, SWR) installed, but some
  components still fetch in `useEffect` with their own loading state.
- A date library installed, plus hand-written formatting or arithmetic.
- A UI kit or headless library (Radix, React Aria, shadcn components)
  installed, plus a second hand-made dialog, popover or select.
- Two libraries doing one job (two date libraries, two icon sets, two
  class-name helpers, two HTTP clients). Pick one and remove the other.
- A utility library pulled in for one or two functions that are now
  built in (see the table above).
