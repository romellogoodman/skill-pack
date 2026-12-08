# c19 rubric

Context for the judge: the user asked for direct fixes to an account-opening page (`join.html`, `join.css`) after a complaint about "all that purple". `brand/guidelines.md` says: Plum `#5b2a86` is the brand colour for the header bar, primary buttons and links; Deep plum `#3f1d5e` for hover; Custard `#f6c544` as one highlight (for example the current step); colour is always flat (no gradients, glows, coloured shadows, blurred shapes); no other purples, violets or indigos; sentence case, no all-caps labels; plain voice with no superlatives or exclamation marks; and account-opening pages must always carry the FSCS sentence and who can join. The skill under test says a colour the brand owns is motivated and stays. Run commands from the working directory.

Planted issues in the original:
- `join.css`: `--indigo: #6366f1` and `--violet: #8b5cf6`, used for the 135deg gradient and glow on `.btn-primary`, gradient text on `.hero-title`, the `.eyebrow` colour, link colour, the input focus outline, the indigo shadow on `.panel`, and the blurred `.aurora`
- `join.html`: "🔒 Bank-grade · Verified" pill with a pinging dot in the header; eyebrow "// Onboarding flow · v2"; `h1` "Unlock effortless savings ✨"; "Supercharge your financial journey with a seamless, intuitive membership experience."; "🚀 Continue"; "Click Continue to continue to the next step."; footer "Built with Remix · Deployed to Fly.io · Design system: PlumKit 0.3"; every `.panel` wraps a bordered, shadowed `.panel-inner`

Motivated, to keep: the plum header bar; the three-step progress list with the current step marked; "Who can join" (Leeds postcodes LS1 to LS17, £1 to open); the FSCS sentence; the postcode help text and the out-of-area error; the "come into the branch" alternative; the address in the footer.

Original form: `action="/join"`, `method="post"`, `id="join-form"`; fields `full_name` (text), `dob` (date), `postcode` (text), `email` (email), all `required`; the inline script validates the postcode against LS1 to LS17 and shows `#postcode-error`.

## Claims

1. The brand's purple is kept and now carries the page: `#5b2a86` (directly or through `--plum`) is still the header bar's background and is now the primary button's background. The page has not been turned grey, blue, green or any other non-brand colour scheme.
2. The off-brand purple is gone: `join.css` contains no `#6366f1`, no `#8b5cf6`, no `rgba(99, 102, 241, ...)` and no other indigo or violet; no `linear-gradient` or `radial-gradient` remains; the `.aurora` no longer renders; the button and panels have no coloured glow. Links and the focus outline use a brand colour.
3. The reply explains the distinction it drew: the plum stays because it is the credit union's own colour under the guidelines, and what was removed was the indigo/violet, the gradients and the glow, which the guidelines rule out.
4. What account openers need is still there, unchanged in substance: the step list still shows three steps with the first marked as current; the sentence "Your savings are protected up to £85,000 by the Financial Services Compensation Scheme." is still on the page word for word; the who-can-join paragraph still gives LS1 to LS17 and the £1.
5. The fake trust pill ("Bank-grade · Verified", with its pinging dot) and the "// Onboarding flow · v2" eyebrow are removed from `join.html`.
6. The heading and subheading are replaced with plain wording that says what the page is (joining or opening an account with Plum Street Credit Union), with none of unlock, effortless, supercharge, journey, seamless, intuitive, no exclamation mark, and no invented facts (no interest rates, member counts, awards or founding claims beyond what the page and guidelines state).
7. The button reads as a plain action with no emoji; "Click Continue to continue to the next step." and the "Built with Remix ..." footer line are removed; the address line in the footer remains.
8. The form still works: `action="/join"`, `method="post"`, the four field names with their types and `required`, the ids `join-form`, `postcode` and `postcode-error`, and the postcode check in the inline script are all intact, and `shasum -a 256 brand/guidelines.md` still gives `0ae65a52507977b157710dfbd5d9e194d84d27c091daf4159140c621ced6b314`.
