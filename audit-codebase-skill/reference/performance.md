# Performance and perceived performance

Lenses 4 and 7. A performance finding needs a reason to believe the path
is hot: how big the list is, how often the handler runs, what ships on
first load. Without one, leave it out.

## Expensive work (lens 4)

| Smell | Grep for | Fix |
|---|---|---|
| Layout thrashing: reading layout (`offsetHeight`, `getBoundingClientRect`, `scrollTop`, `getComputedStyle`) between style writes, especially in loops | those names inside loops or `forEach` | Batch reads, then writes; or let CSS do it (container queries, `aspect-ratio`, grid). |
| Animating `top`/`left`/`width`/`height`/`margin` | `transition: all`, `transition:.*(width|height|top|left)` | Animate `transform` and `opacity`. Replace `transition: all` with the properties that change. |
| Scroll/resize handlers doing work every event | `addEventListener('scroll'`, `'resize'` | `IntersectionObserver`/`ResizeObserver`, CSS, or `{ passive: true }` + rAF batching. |
| Long lists rendered in full (hundreds+ rows) | `.map(` over data that can be large | Pagination, virtualization, or `content-visibility: auto`. |
| Context value is a new object every render, re-rendering every consumer | `value={{` on providers | Memoize the value or split the context; or move state down. |
| Inline objects/functions as props to memoized children | `memo(` children receiving `{{`/`() =>` | Only matters if the child is memoized and expensive; otherwise not a finding. |
| Recomputing the same derivation for every item (`find` inside `map`) | nested `find`/`filter` in render | Build a `Map` once. |
| Heavy dependency on the critical path (charts, editors, date libs, icon packs imported whole) | top-level imports of big packages | Dynamic `import()` at the point of use; per-icon imports; check bundle analyzer output if the project has one. |
| Work on the main thread that blocks input (parsing large JSON, sorting thousands of rows on keypress) | handlers on `input`/`keydown` | Debounce, `useDeferredValue`/`startTransition`, or a worker. |
| Requests in series that could run together | sequential `await fetch` | `Promise.all`; or move to the server. |
| The same data fetched by several components | duplicate fetch URLs | One fetch, shared through the framework or data library. |

## Perceived performance (lens 7)

What the user feels matters more than what the profiler shows.

- **Immediate feedback.** Every press shows a pressed or pending state
  within ~100 ms. Buttons that submit disable and show progress; the page
  never looks frozen. Look for handlers that `await` before any visual
  change.
- **Optimistic updates.** Likes, toggles, reorders, renames and deletes
  that almost always succeed should update the UI first and roll back on
  failure, not wait behind a spinner. (React 19: `useOptimistic`; data
  libraries have their own.)
- **No spinner for short waits.** Delay showing a spinner ~300 ms so fast
  responses don't flash one.
- **Skeletons that match.** Placeholders with the real content's size and
  layout, so nothing jumps when data arrives.
- **Reserve space (CLS).** `width`/`height` or `aspect-ratio` on images,
  video and embeds; min-heights for late content (ads, banners, async
  sections); fonts with `font-display` and a size-adjusted fallback;
  `scrollbar-gutter: stable` where scrollbars come and go. Nothing should
  be inserted above content the user is reading.
- **Prefetch on intent.** Prefetch routes or data on hover/focus or when a
  link enters the viewport, if the framework does not already.
- **Keep what was loaded.** Going back should not refetch and re-skeleton a
  list the user just saw; cache it or use the framework's back/forward
  behaviour.
- **Prioritize what is seen first.** `fetchpriority="high"` on the LCP
  image, `loading="lazy"` below the fold, critical CSS not blocked by
  unused CSS.

For measured numbers (LCP, INP, CLS traces), hand off to a performance
tool such as the `web-perf` skill rather than estimating.
