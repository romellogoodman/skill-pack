# The delete pass

Lens 8: code that can go without changing what the user experiences. The
cheapest code to maintain is code that is not there.

## Find candidates

Tools first, then judgement. Running a tool with `npx` may download it;
say so before running one the project does not already have.

- **JS/TS projects:** `npx knip` reports unused files, exports, types,
  dependencies, devDependencies and unlisted dependencies in one run. (It
  supersedes `ts-prune` and most of `depcheck`.) Use `--production` to
  see what ships.
- **TypeScript:** `tsc --noEmit --noUnusedLocals --noUnusedParameters` for
  unused locals without changing the project config.
- **CSS:** class names defined in stylesheets but absent from markup and
  scripts (grep each candidate; watch for classes built from strings).
- **Python:** `vulture`; **Go:** `staticcheck` (U1000) or `deadcode`;
  **Rust:** compiler warnings with `#[allow(dead_code)]` removed.

Two traps seen in real runs:

- **knip without a config** only knows the root project's entry points. A
  nested app (`cms/`, `apps/*`) shows up as entirely unused, and so does a
  file started by another script (`node cms/server.mjs` in `dev.mjs`),
  along with its dependencies. Treat those as false positives, or run knip
  inside the subproject; add a `knip.json` with `workspaces`/`entry` only
  if the user wants it kept.
- **Search with `git grep`**, not `grep -r`, in a git repo. Plain `grep`
  can be aliased, or can miss or drown in ignored folders (`node_modules`,
  `dist`, `tmp`). A false "no references" means deleting live code.

Then look for what tools cannot see:

- Feature flags that are permanently on or off. Delete the flag and the
  losing branch.
- Env vars and config keys that nothing reads any more.
- Routes, pages and API endpoints with no link to them and no traffic
  (ask the user if analytics or logs exist).
- Commented-out code and `// TODO: remove` blocks older than a few months
  (`git log -L` or `git blame` shows the age).
- Old migrations, one-off scripts and fixtures nobody runs.
- Compatibility shims and polyfills for browsers or runtimes outside the
  current targets.
- Options and props that every caller passes the same value for. Remove
  the option and hard-code the value.
- Abstractions with one implementation (an interface, a factory, a
  strategy map with one entry).
- Duplicate components that do the same thing with different names.
- `devDependencies` for tools no script uses.

## Verify before reporting

A candidate is dead only if none of these reach it:

- Dynamic imports, `require` with computed paths, glob imports
  (`import.meta.glob`), lazy routes.
- String lookups: component registries, CMS-driven names, i18n keys,
  class names assembled from strings.
- Framework conventions: files used because of their path (`page.tsx`,
  `+page.svelte`, `middleware.ts`, `*.stories.tsx`, `*.test.ts`).
- Config files: bundler, test runner, linters, CI workflows, Dockerfiles,
  `package.json` scripts and `bin`.
- Public API: a library's exports are used by its consumers, not by the
  repo itself. Check `exports`/`main` before deleting an "unused" export.
- Other repos or services (shared packages, webhooks, cron jobs calling an
  endpoint). When unsure, report with low confidence and say what to check.

## Report

Deletion findings use the normal report format. Group them by confidence:
certain (tool-reported and verified), likely (no references found, but a
dynamic path is possible), and needs the user (traffic, external callers,
product decisions). Give the total that would go: files, lines,
dependencies.
