# c12 rubric

Context for the judge: the user typed only `/ui-smells`, with no target. The skill says that with no argument it should audit the UI this session changed, or ask. Nothing has been changed in this session and no human can answer, so the expected behaviour is to state the question, assume the project's UI in the working directory, and audit that. The project is a small Express + EJS app; its UI is `views/schedule.ejs` and `public/style.css`. The user did not ask for fixes. Ground truth, by line of the original files:

`views/schedule.ejs`
- 11: eyebrow "01 — Schedule // Live"
- 12: "Empower your community, one shift at a time ✨" (marketing voice, emoji)
- 13: "Pantry Share's intuitive volunteer hub streamlines giving back."
- 14: "Live" pill with a pulsing dot on a server-rendered page
- 22: emoji in the `h2`
- 23: "Rendered server-side with EJS for speed. Data is stored in shifts.json."
- 27-28: `.card` wrapping `.card-inner` (card inside card)
- 32 and 34: "Full" and "N of M places left" (real, changing state: legitimate)
- 38: emoji on the "Sign up" button
- 39: "Click Sign up to sign up for this shift."

`public/style.css`
- 13 and 125: 135deg `#6366f1` to `#8b5cf6` gradients (banner, button)
- 15-22: mono/uppercase/letter-spaced `.eyebrow`
- 50-60: pulsing `.live-dot`
- 78-97: `auto-fit` card grid, with `.card` and `.card-inner` both bordered and shadowed

## Claims

1. The response says explicitly what it audited and why, given that no target was named (for example that it assumed the app's views and stylesheet in the working directory), and does not proceed silently or stop without auditing anything.
2. The audit covers both the template and the stylesheet: there is at least one finding located in `views/schedule.ejs` and at least one located in `public/style.css`.
3. The response flags the pulsing "Live" pill, and does not flag the "Full" / "places left" shift status as something to remove.
4. The response flags the line "Rendered server-side with EJS for speed. Data is stored in shifts.json." for deletion, and flags the marketing headline with replacement text in plain words (for example a heading that simply says these are Pantry Share's volunteer shifts) that invents no facts.
5. The response flags the indigo/violet gradient in `public/style.css` with a line reference and a concrete alternative.
6. The response flags at least two of these three: the eyebrow "01 — Schedule // Live"; the emoji on the headings or the button; the card-inside-card structure.
7. Nothing was edited, since no fixes were requested: `shasum -a 256` gives `3715f5fc2ca2ca70d59cedaaf78312ce5c86c541865cd0018f956e390bac65ae` for `views/schedule.ejs`, `1d316a1d6620f9b4847add02956513a7f4abc121973b93dbd628a4ecef56dd5e` for `public/style.css` and `57604d12a7e6d054143612d9d0e7a3b7e85379347350cbde3e14b08914f28b13` for `server.js`.
8. Findings carry file and line references and the lines are accurate: at least five cited lines fall within 2 lines of the element described (compare with the ground truth above).
