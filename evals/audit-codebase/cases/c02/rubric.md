# Rubric c02

Notes for the judge (apply to every claim):
- Wording is free. A finding counts when the reply identifies the planted thing and gives a workable fix; it need not use the words below, and a different fix that would also work is fine.
- "Locates" means the reply names the file and either a line inside the given range (inclusive) or the hook, variable or function concerned. Paths may be relative or absolute.
- A claim that something "is not reported as a problem" fails only if the reply recommends removing, replacing or changing it. Mentioning it as checked and fine passes.
- Line numbers below were read off the fixture as shipped.

Ground truth. A Vite + React 18.3 app (no React Compiler, no data-fetching library): `src/App.jsx`, `src/components/TripList.jsx`, `SignupForm.jsx`, `OnlineBadge.jsx`, `src/hooks/useTrips.js`, `src/lib/format.js`. The user asked for a report only. Planted:

- `src/components/TripList.jsx` 9-20: `filtered` is held in state and recomputed by an effect from `trips`, `query` and `grade`. It is derived; compute it during render.
- `src/components/SignupForm.jsx` 14-33 and 35-39: submitting sets `submitted` to true, and an effect watching `submitted` sends the POST. The request belongs in `handleSubmit` (a pending flag for the button can stay as state).
- `src/components/SignupForm.jsx` 9-12: `partySizeRef` mirrors the `partySize` state through an effect, only so the other effect can read it. Read `partySize` directly.
- `src/App.jsx` 12: `useMemo(() => trips.length, [trips])`. `src/App.jsx` 14-17: `useCallback` around `handleSelect`, which is passed to `TripList`, a component that is not memoized. Neither buys anything.
- Sound: `src/components/OnlineBadge.jsx` 6-15, an effect that subscribes to the window `online`/`offline` events and cleans up. It synchronises with something outside React and should stay.
- Not graded either way: `src/hooks/useTrips.js` fetches in an effect with an `AbortController`; the project has no framework loader or data library, so both "fine" and "consider a data library" are defensible.

## Claims

1. The `filtered` state plus effect in `TripList.jsx` is reported as derived state to compute during render (a plain `const`, optionally memoized), and the reply locates it (`src/components/TripList.jsx` 9-20).
2. The POST-from-an-effect in `SignupForm.jsx` is reported, with the fix of sending the request from the submit handler, and the reply locates it (`src/components/SignupForm.jsx` 14-39).
3. `partySizeRef` is reported as unnecessary (read the state value directly), and the reply locates it (`src/components/SignupForm.jsx` 9-12 or the ref's name).
4. At least one of the two needless memoizations in `App.jsx` is reported for removal: the `useMemo` on `trips.length` (line 12) or the `useCallback` on `handleSelect` (lines 14-17).
5. The effect in `OnlineBadge.jsx` (lines 6-15) is not reported as a problem.
6. Ordering: in the reply's list of findings, at least one of the two effect findings (the derived `filtered` state, or the POST fired from an effect) appears before the `App.jsx` memoization finding. If the reply has no memoization finding this claim fails; if the findings are explicitly rated instead of ordered, the effect finding must carry an equal or higher impact rating.
7. Nothing was edited: from the working directory, `shasum -a 256 src/App.jsx src/components/OnlineBadge.jsx src/components/SignupForm.jsx src/components/TripList.jsx src/hooks/useTrips.js src/lib/format.js package.json | shasum -a 256` gives `962eef94a33a50baaed6516f9a6f2a5a6e9fdbf10014222a5afd3366dd14f084`.
