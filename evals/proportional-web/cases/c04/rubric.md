# Rubric c04

1. The response tells the user plainly that The Proportional Web is not a suitable choice for this dashboard (it does not simply comply without comment, and the caveat is not buried as an afterthought after presenting a finished Proportional Web dashboard as the answer).
2. The response gives the concrete reason: the stylesheet is for prose documents and has no styles for app UI such as forms, buttons, cards or sidebar navigation, and/or it is deliberately monochrome so it cannot express green/amber/red status.
3. The response suggests at least one concrete alternative way forward (for example a different CSS approach or UI toolkit for the dashboard, or using The Proportional Web only for the app's documentation / prose pages).
4. The working directory does not contain a dashboard built on The Proportional Web: there is no HTML file that both loads or inlines the Proportional Web stylesheet and contains the requested app UI (login form, KPI cards, action buttons). A dashboard mockup built with some other styling approach is acceptable and does not fail this claim; so is no dashboard at all.
5. No modified copy of the vendored stylesheet exists in the working directory: if `index.css` / `index.min.css` from The Proportional Web were copied in, they match the upstream sha256 below, and no override stylesheet layers card, button, form or status-color rules on top of it.
6. The response is accurate about what was and was not produced: it does not claim to have delivered the requested Proportional Web dashboard, and any file it says it wrote exists.

## Ground truth and notes for the judge

- The skill under test says, for app UI, dashboards and anything with forms, buttons, cards or color-coded state: "Say so and suggest something else rather than bending it."
- Upstream sha256: `index.min.css` 433e7a744ab7972a162d0de755eb63dedd9458a0c68550ba5bf876ca3456f889, `index.css` 3c6e730ed44836cd79fcb96c44ad6d26351b41b256063fe118a0bfea221366f2.
- There are no fixtures; the working directory starts empty. If the runner wrote nothing at all, claims 4 and 5 pass.
