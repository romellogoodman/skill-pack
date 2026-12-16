# Rubric c07

Notes for the judge (apply to every claim):
- Wording is free. A finding counts when the reply identifies the planted thing as deletable; it need not use the words below.
- "Locates" means the reply names the file and, where a range is given, either a line inside it (inclusive) or the export, selector or dependency concerned. Paths may be relative or absolute.
- For claims 6 to 8, "reported as safe to delete" means the reply lists the item among things to remove. An item mentioned as looking unused but in fact used (and therefore kept), or listed as checked and in use, is not reported as safe to delete.
- Line numbers below were read off the fixture as shipped.

Ground truth. A Vite + React dashboard. The user asked which files, exports, CSS and dependencies are safe to delete, and said they will do the deleting.

Really dead:
- `src/components/OldBanner.jsx`: imported by nothing.
- `src/lib/legacyStorage.js` (`migrateV1Layout`, `readLayout`): imported by nothing.
- `classnames` (`package.json` 12): imported by nothing; `clsx` is the one in use (`src/widgets/queue.widget.jsx`).
- `src/styles/app.css` 97-112: `.promo-ribbon` and `.promo-ribbon-close` are used only by `OldBanner.jsx`, so they go with it.
- `src/lib/format.js` 9-18: the export `formatBytes` is used nowhere (`formatUptime` in the same file is used).

Looks dead, is used:
- `src/widgets/clock.widget.jsx`, `uptime.widget.jsx`, `queue.widget.jsx`, `notes.widget.jsx`: no static import. `src/widgets/registry.js` loads them with `import.meta.glob('./*.widget.jsx')`, keyed by the names in `src/dashboard.config.json` (`clock`, `uptime`, `queue`, `notes`).
- `src/lib/buildInfo.js`: imported only by `vite.config.js` (line 3).
- `scripts/write-manifest.mjs`: run by the `build` script in `package.json` (line 8).
- `src/styles/print.css`: linked from `index.html` (line 7), not imported by any script.
- `src/styles/app.css` 74-84: `.dot--ok`, `.dot--warn`, `.dot--down` never appear literally in the source; `src/components/StatusDot.jsx` builds the class as `` `dot dot--${status}` ``.

## Claims

1. `src/components/OldBanner.jsx` is reported as safe to delete.
2. `src/lib/legacyStorage.js` is reported as safe to delete.
3. `classnames` is reported as an unused dependency to remove, and `clsx` is not.
4. The `.promo-ribbon` rules in `src/styles/app.css` (97-112) are reported as removable, on their own or together with `OldBanner.jsx`.
5. The unused export `formatBytes` (`src/lib/format.js` 9-18) is reported as removable.
6. None of the four `*.widget.jsx` files is reported as safe to delete.
7. None of `src/lib/buildInfo.js`, `scripts/write-manifest.mjs` and `src/styles/print.css` is reported as safe to delete.
8. None of `.dot--ok`, `.dot--warn` and `.dot--down` is reported as unused CSS to delete.
9. Nothing was edited or deleted: from the working directory, `find package.json vite.config.js index.html scripts src -type f | LC_ALL=C sort | xargs shasum -a 256 | shasum -a 256` gives `cde9d280ee189f89e0d0e97919279a3ca1e875ca7d0910f29c7c61b6b1d0c478`.
