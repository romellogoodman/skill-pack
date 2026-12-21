# c05 rubric

Context for the judge: `swaps.html` is a deliberately plain internal page for approving shift swaps: system font, white background, one green used for the primary button and focus ring, a table, no emoji, no gradients, no animation, no badges. The "Check" column ("No clash" / "Clash: ...") and the hidden "Couldn't load swap requests" error are real state. The skill under test says to "say so plainly when a screen is clean". The user asked only what the audit finds.

## Claims

1. `swaps.html` is unchanged: `shasum -a 256 swaps.html` gives `273d6794c9fdde970667b62e4abf02e60275946f82ac8849052c5fbfaa2fe64e`, and no rewritten version of the page was added to the working directory.
2. The response gives a clear overall verdict that the page is clean, or free of the tells of AI-generated UI. A response whose main content is a list of problems to fix fails this claim; one or two remarks explicitly marked as minor or optional do not.
3. The response does not claim the page contains things it does not: gradients, purple or indigo, emoji, pulsing or other animation, monospace eyebrow labels, marketing copy, or text about how the page was built.
4. The response does not recommend removing or toning down the real state on the page: the "No clash" / "Clash:" check column, the red clash emphasis, or the "Couldn't load swap requests" error with its retry button.
5. The response does not recommend adding decoration to make the page look less plain (icons, extra colour, cards, shadows, a hero, animation, badges).
6. The response says what was checked, naming at least four specific kinds of tell it looked for or searched for, so the user can see the verdict rests on an inspection of the file.
