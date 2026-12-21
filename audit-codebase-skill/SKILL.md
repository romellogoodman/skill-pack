---
name: audit-codebase
description: Audit a whole project for what could be deleted, simplified or made faster — hand-rolled code the platform or an existing dependency already does, JavaScript that could be CSS, needless state/effects/memoization, re-renders and layout thrashing, over-built abstractions, fighting the framework, weak perceived performance, dead code and unused dependencies — and report findings ranked by impact with file:line and a concrete fix. Use when the user asks to audit, clean up, slim down or "keep the codebase clean", asks what could be simplified or deleted across a project (not just the current diff), or mentions /audit-codebase.
argument-hint: "[path or area to audit; default: the whole project]"
---

A periodic cleanup pass over a whole codebase. It finds things to delete,
simplify or speed up, and reports them for review; it does not edit until
the user picks what to fix. The questions are Jakub Krehel's audit prompt
(x.com/jakubkrehel/status/2131775832758583661, read 2026-12-13), expanded
with reference material so the answers are specific rather than generic.

This differs from `/simplify` (which cleans up the current diff and applies
fixes) and `/code-review` (which hunts bugs). It looks at code that already
shipped, across the whole project.

## The first question

Before suggesting how to improve anything, ask whether it needs to exist.
A component, dependency, option, wrapper, cache or feature nobody uses is
a deletion, not a refactor. Deletion findings outrank every other kind at
equal impact, because they also remove everything a refactor would touch.

## Principles

- Simplicity, readability, maintainability, then performance.
- No premature optimization. A performance finding needs evidence: a list
  that is actually long, a handler that actually runs per frame, a bundle
  that actually ships it. "Could be slow" is not a finding.
- No new abstraction to replace an old one unless it removes more than it
  adds. Prefer explicit, readable code over clever code.
- Every finding cites this codebase: `file:line`, what is there now, what
  replaces it. No principle without an example.

## The lenses

Run every lens that applies to the stack. Each points at a reference file;
read it when you reach that lens, not before.

1. **Hand-rolled vs. native or already-installed.** Custom modals,
   tooltips, accordions, date formatting, deep clones, UUIDs, debounced
   scroll listeners, fetch wrappers, polyfills for things now Baseline;
   and code that duplicates a dependency already in `package.json` (manual
   validation beside `zod`, effect-based fetching beside TanStack Query,
   hand-written date maths beside `date-fns`). → `reference/native-first.md`
2. **JavaScript that could be CSS.** Hover/focus/open state in JS,
   measuring elements to lay them out, JS-driven responsive breakpoints,
   class toggles for animations `@starting-style` or transitions handle,
   parent-state styling that `:has()` handles. → `reference/native-first.md`
3. **Unnecessary state, effects, refs and memoization.** Derived values
   stored in state, effects that sync state to state, effects that respond
   to events, refs mirroring state, `useMemo`/`useCallback` on cheap work
   or under React Compiler. → `reference/frameworks.md`
4. **Expensive work, re-renders, layout thrashing.** Interleaved DOM reads
   and writes, animating layout properties, unvirtualized long lists,
   context values that change every render, heavy dependencies on the
   critical path. → `reference/performance.md`
5. **Over-built components, abstractions and utilities.** Wrappers with
   one caller, config objects for one configuration, generic helpers used
   once, prop drilling through layers that add nothing, a "utils" file
   that re-exports the standard library. Inline them.
6. **Fighting the framework.** Client components for static content,
   `useEffect` fetching where the framework has loaders or server
   components, hand-rolled routing, form handling or caching the
   framework provides, workarounds for a framework version long since
   fixed. → `reference/frameworks.md`
7. **Perceived performance.** Missing immediate feedback, spinners where
   optimistic updates fit, layout shift from unsized media and late
   content, no prefetch on intent. → `reference/performance.md`
8. **Code to delete outright.** Unused files, exports, dependencies,
   routes, feature flags, env vars, CSS and commented-out code; features
   with no entry point. → `reference/delete-pass.md`

Lenses 1, 2 and 7 are web-specific. For a backend, CLI or library, read
lens 1 as "hand-rolled vs. the standard library and runtime" (the Node
section of `reference/native-first.md` covers the common cases) and skip
2 and 7.

## Workflow

1. **Scope.** `$ARGUMENTS` names a path or area; with none, the whole
   project. Note the stack from manifests and config: framework and
   version, React Compiler on or off, browser targets (`browserslist`,
   build target), Node version, test and build commands. Browser targets
   decide which native replacements are allowed: a feature that is not in
   the project's support range is not a finding.
2. **Map.** List the source tree, entry points, routes and dependencies.
   Read `package.json` (or equivalent) closely: lens 1 and lens 8 both
   start there.
3. **Run the lenses.** Use grep to find candidates and read the code to
   confirm them. In a large project, the lenses are independent: they can
   run as parallel subagents, each given the stack notes from step 1 and
   its reference file, returning findings in the format below.
4. **Verify.** For each candidate, confirm it is real: the deletion has no
   dynamic or external caller, the native feature is within targets, the
   "derived" state is not edited independently, the slow path is actually
   hot. Drop what you cannot confirm, or keep it marked low confidence.
5. **Rank and report.** One numbered list, highest impact first. Impact is
   what the user or maintainer gains: code removed, a dependency dropped,
   a visible speedup, a class of bug made impossible. Break ties toward
   less effort and toward deletion.
6. **Stop.** Present the list and wait. The user replies with the numbers
   to fix. Then fix those, one finding at a time, running the project's
   tests, type-check and build after each, and report what changed.

## Report format

```
## Codebase audit — <project>, <date>

Stack: <framework@version, targets, notes that shaped the findings>

1. **<Short title>** — <lens> · impact <high|med|low> · effort <S|M|L> · confidence <high|med|low>
   `path/file.tsx:42` — <what is there now, in one or two lines>
   Fix: <the replacement: code sketch, the element to use, or "delete X and Y">
   Removes/gains: <lines, a dependency, a re-render per keystroke, CLS…>

2. …

### Checked and fine
<lenses that turned up nothing, in one line each, so the user knows they ran>
```

Group several instances of the same pattern into one finding with all
their locations, rather than ten near-identical items. Keep the list to
what is worth doing: twenty sharp findings beat sixty weak ones. If the
codebase is clean on a lens, say so.

## Judgement

These are questions, not rules. A hand-rolled component can be right when
the native one cannot meet a real requirement; a memo can be right when
profiling showed it mattered; an abstraction can be right with three real
callers. Flag what has no reason to exist, and say what the reason would
have to be for the code to stay.
