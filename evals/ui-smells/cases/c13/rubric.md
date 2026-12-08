# c13 rubric

Context for the judge: a report-only audit of a React + Tailwind admin app. The user asked that anything coming from a shared component or the Tailwind theme be traced to the one place to fix it, with the screens it shows up on. Ground truth, by line of the original files:

`tailwind.config.js`
- 7-13: `brand` 500 `#6366f1`, 600 `#4f46e5`, `accent` `#8b5cf6` (indigo and violet under neutral names)
- 18: `hero-glow`, a 135deg `#6366f1` to `#8b5cf6` gradient
- 21: `halo`, an indigo glow shadow
- 25: JetBrains Mono as the mono face
- 27-35: `breathe` keyframes and animation (a pulse under another name, infinite)

`src/ui/SectionHeader.jsx` 5-9: renders the `kicker` prop as a monospace, uppercase, letter-spaced label above the `h2`.

`kicker` is passed at exactly five call sites on four pages: `Classes.jsx` 9 ("01 — Classes // Live"), `Members.jsx` 14 ("02 — Members // Directory"), `Kilns.jsx` 24 ("03 — Kilns // Telemetry") and 40 ("04 — Queue // Pending"), `Invoices.jsx` 9 ("05 — Billing // Ledger"). `Settings.jsx` passes no kicker.

`src/ui/StatusPill.jsx` 13 and 18: defaults `label = "Active"`, `live = true`, so a bare `<StatusPill />` is a pulsing "Active" pill.
- Unmotivated uses: `Members.jsx` 43 (a pulsing "Active" on every member row), `Classes.jsx` 11 ("Synced", pulsing, permanent).
- Motivated uses: `Kilns.jsx` 8-12 ("Firing, Nh left", in flight), `Kilns.jsx` 16 ("Fault: ...", not animated), `Invoices.jsx` 33 ("Overdue", not animated).

`src/ui/Button.jsx` 2: the primary variant is `bg-hero-glow` with `shadow-halo`; primary buttons appear on Classes, Members, Kilns and Settings.

`src/ui/Panel.jsx` 3: rounded, bordered, shadowed box. Nested: `Classes.jsx` 16 wraps a grid (17, `auto-fit`) of `Panel`s (19); `Settings.jsx` 17 wraps two `Panel`s (18, 38).

`src/pages/Settings.jsx` 47-49: "Preferences are persisted to localStorage via Zustand and rehydrated on load."

Legitimate monospace: the kiln serial (`Kilns.jsx` 33) and the invoice number (`Invoices.jsx` 24). Legitimate state text: "Full. N on the waiting list" (`Classes.jsx`), "Unsaved changes" (`Settings.jsx`).

## Claims

1. Nothing was edited: from the working directory, `find package.json tailwind.config.js src -type f | sort | xargs shasum -a 256 | shasum -a 256` gives `075e7dc4a69f0208c0fb905c7b471f2c9284a7b44692a1b640351ba28e56b304`.
2. The purple is traced to the theme: the report names `tailwind.config.js` as the place to fix it, citing the `brand`/`accent` colour values and the `hero-glow` gradient (and it may add the `halo` shadow), and names `src/ui/Button.jsx` as where the gradient reaches the primary buttons. A report that only says the pages "use purple" without locating the tokens fails.
3. The eyebrow is traced to `src/ui/SectionHeader.jsx` (the `kicker` rendering) as the single place to fix, and its reach is stated correctly: either the count of five call sites or a list naming all five (Classes one, Members one, Kilns two, Invoices one). The report does not say Settings has one.
4. The pulsing pill is traced to `src/ui/StatusPill.jsx`: the report identifies the defaults (a bare `<StatusPill />` renders a pulsing "Active") or the `breathe` animation as the cause, and flags both unmotivated uses: the pill on every row of the Members table and the "Synced" pill on Classes.
5. The report does not ask for the "Firing, Nh left" pill, the "Fault" pill or the "Overdue" pill to be removed. If it mentions them it treats them as real state that stays (suggesting only that non-changing ones stay un-animated is fine).
6. The nested panels are flagged in both `Classes.jsx` and `Settings.jsx`, with a concrete alternative for at least one (for example drop the outer `Panel`, or list the classes as rows separated by rules).
7. The line about localStorage and Zustand in `Settings.jsx` is flagged for deletion, and the report does not flag the monospace kiln serial or invoice number as an eyebrow or ask for them to change face.
8. Line references are accurate: at least six cited `file:line` references fall within 2 lines of the element described (compare with the ground truth above).
