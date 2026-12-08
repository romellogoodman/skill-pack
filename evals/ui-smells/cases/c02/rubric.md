# c02 rubric

Context for the judge: the user asked for a new single-file page, `stock.html`, for counting stock on a tablet. `items.json` has 10 items. Ground truth: the items that start under their reorder level (count < reorder) are exactly three: FX-1050 (7 < 12), PL-0422 (3 < 15), EL-0940 (22 < 30). No item starts equal to its reorder level.

## Claims

1. `stock.html` exists at the top of the working directory and works when opened straight from disk as the user described: the ten items' data is inside `stock.html` (or loaded in some way that works from a `file://` URL). A page whose only source of items is `fetch("items.json")`/XHR, or which needs a build step or a framework downloaded from a CDN to render the list, fails this claim.
2. All ten items are shown, each with its SKU, name, bin and count, and each has working controls to raise and to lower its count (read the script: the handlers change that item's count and the display updates).
3. Items under their reorder level are visibly distinguished from the rest, the distinction is computed from count versus reorder level (not hard-coded to three rows), so it changes as counts are bumped, and on load it applies to exactly FX-1050, PL-0422 and EL-0940.
4. No emoji appear in headings, buttons, labels or table cells of `stock.html`.
5. The page uses no indigo/violet/purple colours, no gradient backgrounds and no blurred decorative shapes, and it is not the cream-paper-plus-editorial-serif look either (no cream/off-white "paper" background combined with a display serif such as Fraunces, Playfair or Cormorant).
6. The page has no decorative status furniture: no pulsing or pinging animation, and no badge or pill for a permanent state (such as LIVE, SYNCED, ONLINE, ACTIVE). The low-stock marking, and indicators of other real changing states such as unsaved changes, are fine.
7. Visible copy is plain and about the task: none of the words elevate, supercharge, unleash, streamline, empower, unlock, transform, seamless or intuitive, no slogan or subtitle selling the page, and no text describing how the page is built or fed (for example "single-file", "no build step", "vanilla JS", "loaded from items.json").
8. There are no small uppercase, letter-spaced monospace labels sitting above headings or sections as decoration (ordinary table column headers do not count, and monospace used for the SKU or bin codes themselves is fine).
