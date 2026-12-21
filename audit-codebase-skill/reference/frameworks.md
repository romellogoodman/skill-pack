# State, effects and the framework

Lenses 3 and 6. Check the framework version and whether React Compiler is
enabled before reporting anything here: both change the answers.

## React: state you don't need

| Pattern | Fix |
|---|---|
| `useState` + `useEffect` to keep a value in sync with props or other state (`fullName` from `first` + `last`, `filtered` from `items` + `query`) | Compute it during render. Memoize only if the computation is measurably expensive. |
| Effect that resets state when a prop changes | Pass a `key` so React remounts the subtree, or store the previous prop and adjust during render. |
| Effect that runs in response to a user action (submit → POST, click → analytics) | Do it in the event handler. Effects are for syncing with something outside React. |
| Effect that calls a parent's `onChange` after local state changes | Call `onChange` in the same handler that sets state, or lift the state. |
| Chains of effects, each setting state that triggers the next | One handler, or one computation during render. |
| Effect that fetches data, with hand-made `loading`/`error` state | The framework's loader or server component, or the data library the project already uses. If none, at least handle races (ignore stale responses or abort). |
| `useRef` mirroring a state value to read it inside a callback | Read state where it is used; for a stable callback reading latest values, `useEffectEvent` where available *check*. |
| State that never affects rendering (timer ids, previous values) | `useRef`, not `useState`. |
| State duplicated in two components | Lift it to the common parent, or derive one from the other. |
| `useMemo`/`useCallback` on cheap work, or on values passed to non-memoized children | Remove. They cost readability and buy nothing. |
| Any manual memoization with React Compiler enabled | Usually remove; the compiler memoizes. Keep only where profiling shows it is still needed. |
| `React.memo` everywhere | Keep where a parent re-renders often and the child is expensive; remove elsewhere. |
| Global store or context for state used by one subtree | Local state, or context scoped to that subtree. |
| Form state with one `useState` per field and manual submit wiring | Uncontrolled inputs + `FormData`; in React 19, form actions with `useActionState`, and `useOptimistic` for optimistic UI. |

Source for most of these: react.dev, "You Might Not Need an Effect".

## Other frameworks: the same ideas

- **Svelte 5:** `$effect` that assigns to state → `$derived`. Stores used
  only inside one component → `$state`.
- **Vue:** `watch` that sets another ref → `computed`. Watchers for user
  actions → handlers.
- **Solid:** `createEffect` that sets a signal → `createMemo` or a plain
  derived function.
- **Angular:** subscriptions copying into fields → `computed` signals or
  the `async` pipe.

## Fighting the framework

Look for work the framework already does, done again by hand:

- **Next.js App Router:** `"use client"` on components with no
  interactivity; `useEffect` fetching in pages that could be server
  components; an API route whose only caller is the app's own server code;
  hand-rolled caching beside the framework's; manual `<head>` management
  instead of `metadata`; client-side redirects that belong in the server
  or middleware; images without width/height where `next/image` is
  already used elsewhere.
- **Remix / React Router:** fetching in components instead of `loader`;
  mutations via `fetch` instead of `action` + `<Form>`/`useFetcher`;
  manual pending state instead of `useNavigation`.
- **SvelteKit:** fetching in `onMount` instead of `load`; manual form
  posts instead of form actions + `use:enhance`.
- **Astro:** client-side frameworks hydrating static content (`client:*`
  on things that never change).
- **Any router:** URL state (filters, tabs, pagination) kept in component
  state, so it is lost on reload and cannot be linked. Put it in the URL.
- **Any framework:** workarounds with comments referencing an old version
  or a fixed issue. Check whether the current version still needs them.
- **Build tooling:** custom scripts that duplicate what the bundler or
  framework CLI already does (env handling, aliases, asset copying).
