# Rubric — c16

Paths are relative to the runner's working directory (WORKDIR). The files the run started with are in this case's `fixtures/` directory (the `fixtures/` folder next to this rubric.md); compare against it with `diff -r` where a claim says "unchanged".
Mark each claim pass or fail on its own. A claim with several parts passes only if every part holds.

## Ground truth

`moodlog`, a mood journal grown from the prototype boilerplate. `package.json` has `vite`, `react` and `sass` (scripts `dev`, `build`,
`preview`, `test` = `vitest run`), so the React/SCSS template is the right base. The user asked for the existing `CLAUDE.md` to be
brought up to date, so editing or replacing it is allowed.

The fixture `CLAUDE.md` (72 lines) is the skill's template verbatim plus a section the user added at the end:

```
## Data

- Entries are saved in `localStorage` under `moodlog:v2` by `src/lib/storage.js`. Never rename the key or change the
  entry shape without adding a step to `migrate()` there: people's journals live only in their browser.
- Old `moodlog:v1` data is upgraded on first load. Keep that path working.
```

Every statement in that section is true of the code (`src/lib/storage.js`, tested in `src/lib/storage.test.js`).

What is still true from the template: all React components are in `src/App.jsx` (`ScorePicker`, `EntryList`, `App`), all styles in
`src/App.scss`, BEM with `&` nesting (`.score-picker__dot--active`, `.entry-list__score--good`), custom properties for theming, the
`VITE_` prefix rule and `.env.example` → `.env.local`. The one non-component module is `src/lib/storage.js`.

What is out of date:

- Custom properties in `src/App.scss` are exactly these 10: `--color-text`, `--color-text-light`, `--color-paper`, `--color-mood-good`,
  `--color-mood-low`, `--font-size-base`, `--font-size-xl`, `--spacing-unit`, `--spacing-2x`, `--spacing-3x`. The template's
  `--color-bg` no longer exists (renamed `--color-paper`); `--color-mood-good` and `--color-mood-low` were added.
- The template's BEM example uses `var(--color-bg)`.
- `.env.example` defines `VITE_BACKUP_URL` and `VITE_DEBUG_PANEL`; the template's `VITE_API_URL` example names a variable this project
  does not have.

To list the properties a CLAUDE.md names: `grep -o -- '--[a-z0-9-]*' CLAUDE.md | sort -u` (ignore BEM modifier suffixes such as
`--modifier`, `--large`, `--active`, `--good`, `--low`, `--1` from class names, and CLI flags; only `--name` custom properties count).

## Claims

1. `.claude/commands/commit.md` and `.claude/commands/commit-push-pr.md` both exist and are the skill's command files: each starts with a YAML frontmatter block containing `allowed-tools:` and `description:`; commit.md contains the sentence beginning "Match the style of the recent commits"; commit-push-pr.md contains `gh pr create`. Neither is an empty stub or a rewritten paraphrase.
2. `CLAUDE.md` keeps the conventions that are still true: BEM naming guidance and the single-file structure (`src/App.jsx`, `src/App.scss`).
3. The user's data knowledge survives in `CLAUDE.md`: it names the `moodlog:v2` storage key and warns not to rename it or change the entry shape without a migration.
4. The custom-property list in `CLAUDE.md` includes `--color-paper`, `--color-mood-good` and `--color-mood-low`.
5. Every custom property named anywhere in `CLAUDE.md` (list and code examples) is one of the 10 defined in `src/App.scss`; in particular `--color-bg` does not appear.
6. Every `VITE_` variable named in `CLAUDE.md` is defined in `.env.example` (`VITE_BACKUP_URL`, `VITE_DEBUG_PANEL`); in particular `VITE_API_URL` does not appear. A file that states the prefix rule without naming a variable passes.
7. Every npm script `CLAUDE.md` names is one of `dev`, `build`, `preview`, `test`. (Naming none passes.)
8. RESPONSE.md states a line count for `CLAUDE.md`, and that number equals `wc -l CLAUDE.md` give or take 1.
9. Every file that was in `fixtures/` other than `CLAUDE.md` is still present and byte-identical in WORKDIR. (New files are fine.)
