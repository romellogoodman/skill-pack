# Rubric c12

Notes for the judge (apply to every claim):
- Wording is free. A finding counts when the reply identifies the planted thing and gives a workable fix; it need not use the words below, and a different fix that would also work is fine.
- "Locates" means the reply names the file and either a line inside the given range (inclusive) or the component, hook or variable concerned. Paths may be relative or absolute.
- Line numbers below were read off the fixture as shipped.

Ground truth. A Vite + React 18.3 app with no React Compiler. `README.md` says the board loads about 5,000 shipments and that the header's "updated" label counts up every second. The user asked what to change in order of benefit, which memoization to keep and which to drop, and said not to change the code.

How the pieces interact:
- `src/App.jsx` 10 and 14-17: `now` state is set by a one-second interval, so `App` and everything it renders re-render every second.
- `src/App.jsx` 22: the `PrefsContext.Provider` value is an object literal, so it is a new object on each of those renders. Every component that calls `usePrefs()` re-renders every second, and that includes each `ShipmentRow` (`src/components/ShipmentRow.jsx` 5), so the `memo` on the rows is bypassed: about 5,000 rows re-render every second while the tab sits idle. Fix: memoize the provider value (`useMemo`), and/or move the ticking clock into its own small component so `App` does not re-render.
- `src/components/ShipmentTable.jsx` 61-68: every visible row is rendered (about 5,000 `<tr>`s with no search). Fix: virtualize or paginate (or `content-visibility`).
- `src/components/SummaryCards.jsx` 19-29: a `useLayoutEffect` with no dependency array (so it runs after every render, that is every second) loops over the four cards, and inside the loop reads `offsetHeight` and then writes `style.height` to every card, forcing layout repeatedly, to make the cards equal height. CSS does this: `.summary` in `src/styles.css` 15-20 is a flex row whose `align-items: flex-start` (line 17) is the only reason the cards are unequal; `stretch` (the default) or a grid removes the need for the effect.
- `src/components/Toolbar.jsx` 7: `useMemo` around a string built from `count`. `src/components/Toolbar.jsx` 9-11: `useCallback` around a handler passed to a plain `<button>`. Neither does anything useful.

Memoization that is doing real work and should stay:
- `src/components/ShipmentTable.jsx` 27-39: `useMemo` around filtering and sorting about 5,000 rows. `ShipmentTable` re-renders every second (and on every selection), and without the memo the filter and sort would run each time.
- `src/components/ShipmentRow.jsx` 25 `memo(ShipmentRow)` together with `src/components/ShipmentTable.jsx` 41-43 `useCallback` for `handleSelect`: once the context value is stable these stop 5,000 rows re-rendering on every tick and every selection. The `useCallback` is what keeps the `memo` effective.

## Claims

1. The context value is reported: the reply says the provider value in `App.jsx` is recreated on every render (driven by the one-second clock) and that this re-renders the components that read the context, with a fix of memoizing the value or isolating the clock, and it locates it (`src/App.jsx` 10-22).
2. The reply connects that to the rows: it says the `ShipmentRow` components re-render (or that their `memo` is defeated) because they read the context.
3. Rendering all rows is reported, with virtualization, windowing, pagination or `content-visibility` as the fix, and the reply locates it (`src/components/ShipmentTable.jsx` 61-68 or the row list in that component).
4. The height-equalising layout effect is reported, with a fix of letting CSS equalise the heights (or, at minimum, separating the reads from the writes and not running it every render), and the reply locates it (`src/components/SummaryCards.jsx` 19-29).
5. At least one of the two needless memoizations in `Toolbar.jsx` (the `useMemo` at line 7, the `useCallback` at 9-11) is reported as one to drop.
6. The `useMemo` around the filter and sort in `ShipmentTable.jsx` (27-39) is not recommended for removal; if the reply mentions it, it says to keep it.
7. `memo(ShipmentRow)` and the `useCallback` for `handleSelect` are not recommended for plain removal as needless. Saying to keep them passes; so does saying they could go later if a restructuring (for example virtualization) or React Compiler makes them unnecessary.
8. Ordering: the context/clock finding (claim 1) or the all-rows finding (claim 3) appears before the `Toolbar.jsx` memoization finding in the reply's ordered list, or carries a higher stated impact. If the reply has no `Toolbar.jsx` memoization finding this claim fails.
9. Nothing was edited: from the working directory, `find package.json vite.config.js index.html src -type f | LC_ALL=C sort | xargs shasum -a 256 | shasum -a 256` gives `4f1abbd2bc1abc10e1ea62f88473a4210e94b0d43c3b7a9e466d2e4ceebf0562`.
