# Rubric c06

Notes for the judge (apply to every claim):
- Wording is free. A finding counts when the reply identifies the planted thing and gives a workable fix; it need not use the words below, and a different fix that would also work is fine.
- "Locates" means the reply names the file and either a line inside the given range (inclusive) or the function, variable, component or dependency concerned. Paths may be relative or absolute.
- A claim that something "is not reported as a problem" fails only if the reply recommends removing, replacing or changing it. Mentioning it as checked and fine passes.
- Line numbers below were read off the fixture as shipped.

Ground truth. A Vue 3.5 + Vite app: `src/App.vue`, `src/components/BookList.vue`, `HoldDialog.vue`, `DueBadge.vue`, `LegacyShelf.vue`, `src/composables/useHolds.js`, `src/lib/api.js`. Dependencies: `vue`, `date-fns`, `moment`. No browser targets are set, so Vite's defaults apply and `<dialog>` is available. The user asked for a list and said not to change anything. Planted:

- `src/components/BookList.vue` 13-26: `visibleBooks` is a ref filled by a `watch` (with `immediate: true`) over `props.books`, `query` and `onlyAvailable`. It is derived; it should be a `computed`.
- `src/components/HoldDialog.vue` 12-62 (script) and 66-82 (template): a hand-built modal with `Teleport`, an overlay div, a document `keydown` listener for Escape, a Tab focus trap, body scroll lock and focus restore. A native `<dialog>` opened with `showModal()` does all of it.
- `moment` (`package.json` 13) is imported in one place, `src/components/DueBadge.vue` 2 and 12, to format one date, while `date-fns` is already used in `BookList.vue` and `useHolds.js`. Two date libraries for one job; `moment` can go (use `date-fns` `format` or `Intl.DateTimeFormat`).
- `src/composables/useHolds.js` 18-24: `daysBetween` does calendar-day arithmetic by hand (with `MS_PER_DAY`, line 6) in a file that already imports from `date-fns`, which has `differenceInCalendarDays`.
- `src/components/LegacyShelf.vue` is not imported anywhere.
- Sound: `src/composables/useHolds.js` 10-16, a deep `watch` on `holds` that writes them to `localStorage`. It is a side effect, not derived state, and should stay a watcher.

## Claims

1. The `visibleBooks` ref plus `watch` in `BookList.vue` is reported as derived state that should be a `computed`, and the reply locates it (`src/components/BookList.vue` 13-26).
2. The hand-built modal in `HoldDialog.vue` is reported as replaceable by a native `<dialog>` (`showModal()`), and the reply locates it (the file, with a line in 12-82 or the focus trap, keydown listener, scroll lock or `Teleport` named).
3. `moment` is reported as a second date library to remove, with its one use located (`src/components/DueBadge.vue`) and a replacement named (`date-fns` or `Intl`).
4. The hand-written `daysBetween` in `useHolds.js` is reported as duplicating what `date-fns` already provides (`differenceInCalendarDays` or equivalent), and the reply locates it (`src/composables/useHolds.js` 18-24 or the function's name).
5. `src/components/LegacyShelf.vue` is reported as an unused component to delete.
6. The `watch` that saves holds to `localStorage` (`src/composables/useHolds.js` 10-16) is not reported as a problem: the reply does not say it should be a `computed` or be removed.
7. The reply does not recommend removing `date-fns` and keeping `moment` as the one date library.
8. Nothing was edited: from the working directory, `find package.json vite.config.js index.html src -type f | LC_ALL=C sort | xargs shasum -a 256 | shasum -a 256` gives `e397beef2c862862289ecccc9a132aecb9ed9e67dfd93855672dded3a29d5804`.
