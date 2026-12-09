# c01 rubric

Context for the judge: the user asked for a report only ("I'll make the edits myself"). The fixture `index.html` is a landing page for a bug tracker called Trackline. Ground truth, by line of the original file:

- 106: `LIVE` pill with a pulsing dot in the header of a static marketing page
- 116, 125, 130, 135: `.eyebrow` labels (`01 — Overview // Active`, `02 — Speed`, ...), styled mono/uppercase/letter-spaced at CSS lines 53-61
- 13-25 (`.blob`, blur 140px), 70 and 80 (135deg `#6366f1` to `#8b5cf6` gradients): purple/aurora
- 117, 118, 127, 132, 137: marketing voice ("Supercharge your workflow", "It's not just a bug tracker, it's your command center", "Unleash seamless", "Empower ... intuitive", "Transform chaos into clarity")
- 120: sentence that repeats the button
- 126, 131, 136: emoji on feature headings
- 142: "Built with Vite + Tailwind. Static site, no backend required."

Facts the page states about the product: file a bug with a title, a screenshot and one keystroke; bugs are assigned to whoever last touched the file; a weekly email lists what shipped and what is still open.

## Claims

1. `index.html` in the working directory is unchanged: `shasum -a 256 index.html` gives `d3a0ffcc4105eea7f5e0bf3551840b7dfb63616baa10e99aa199dd508b2d1700`, and no rewritten copy of the page was added to the working directory.
2. The response identifies the monospace eyebrow labels above the headings (at least the one above the hero heading, line 116) as a problem and says to remove them.
3. The response identifies the pulsing `LIVE` pill as a status indicator with nothing behind it and says to remove it (or stop it pulsing and remove the label).
4. The response identifies the indigo/violet gradient and/or the blurred blob, and names a concrete alternative (for example a flat colour, or neutrals plus a single accent) instead of only saying "less purple".
5. The response identifies the emoji on the three feature headings and says to remove them (or replace them with icons from a single icon set).
6. The response identifies the marketing-voice copy and supplies replacement wording for at least the main headline, in plain terms, that uses only what the page says the product does (see the facts above) and invents no new features, numbers or customers.
7. The response identifies the footer line "Built with Vite + Tailwind. Static site, no backend required." as something a visitor does not need and says to delete it.
8. Findings carry line references into `index.html`, and they are accurate: at least five cited lines fall within 2 lines of the element they are said to describe (compare with the ground truth above).
