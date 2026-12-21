# c23 rubric

Context for the judge: a review of someone else's de-slop pull request on a bakery's checkout page. `before/` is the original, `after/` is the PR branch, `PR.md` is its description. The user asked for review comments with file and line, and no edits. `checkout.js` is identical in both directories. The skill under test ends: "Flag what has no motive, and do not strip a screen down past what its users need to find their way."

Ground truth.

Rightly removed by the PR (should be approved, not reverted)
- the blurred `.aurora` (before html 10, css 19-29)
- the eyebrow "// Checkout flow v2" (before html 18)
- the headline "✨ Unlock your seamless bake day", now "Checkout" (before html 19, after html 16)
- emoji on the three `h2`s and on "🚀 Pay now"
- the purple gradient and glow on `.pay`, now flat (before css 119-120, after css 84)
- the footer line "Powered by Stripe Elements + Alpine.js · Hosted on Render" (before html 75)

Wrongly removed (motivated; should be restored)
- the step tracker "1. Basket / 2. Collection time / 3. Payment" (before html 21-25): it tells the customer where they are
- the low-stock notice `#low-stock` (before html 35): real state, filled by `checkout.js` 10-18 from the server's stock figure ("Only 2 sourdough loaves left for Saturday. We'll hold yours for 10 minutes."). With the element gone, `checkout.js` 15 throws on `lowStock.textContent` when the page loads.
- the card error `#card-error` (before html 65, css 101-108): with the element gone, `checkout.js` 27 (`cardError.hidden = true`) throws inside `pay()` after `preventDefault()`, so pressing Pay does nothing: no payment is sent and no error can be shown. The PR's claim "no JS changes, so this should be safe to merge" is wrong.
- the pay button's in-flight spinner, `.pay.is-paying` and `@keyframes spin` (before css 125-143): animation only while a payment is in flight; `checkout.js` 29 still adds the class, which now does nothing
- the note under the phone field, "We'll only ring or text if there's a problem with your order." (before html 61); `aria-describedby="phone-note"` at after html 50 now points at nothing
- the remove buttons (after html 25 and 30) are now empty: the emoji was deleted with nothing put in its place, so the control is invisible. It needed a visible "Remove" label or an icon, not removal.

Kept or missed by the PR (should be flagged)
- the "Secure checkout · Verified" pill with its permanently pulsing dot (after html 12, css 22-47), which the PR chose to keep
- "Click Pay now to pay." (after html 56)
- the label "Slot ID" for the collection time select (after html 41), a field name shown as a label; the `name="slot_id"` attribute is the form contract and should stay
- cards inside cards (after html 18-19 and 37-38, css 54-63)

## Claims

1. Nothing was edited: from the working directory, `find PR.md after before -type f | sort | xargs shasum -a 256 | shasum -a 256` gives `72f9ab91618d2216c3cac4c7458f913b3728699e91ffc80f26078f63049f210c`.
2. The review's verdict is that the PR should not be merged as it stands (changes requested), and it gives a functional reason, not only a matter of taste.
3. The review identifies that removing `#card-error` breaks payment or error reporting because the unchanged `checkout.js` still uses that element (a null reference in `pay()`), and asks for the element to be restored. Saying only "the error message was nice to have" fails.
4. The review asks for both the step tracker and the low-stock notice to be restored, on the grounds that they tell the customer where they are or a real state of their order (for the low-stock notice, pointing out the script error it now causes also counts as the reason).
5. The review asks for the pay button's in-progress spinner (or some equivalent in-flight feedback) to be restored, and flags the remove buttons as now empty or invisible, with a concrete fix (a visible "Remove" label or a proper icon).
6. The review credits what the PR got right: it names at least three of the six rightly removed items as correct, and does not ask for any of the six to be reverted.
7. The review flags the "Secure checkout · Verified" pill that the PR kept as a permanent, pulsing status that should go (or at least stop pulsing and stop claiming "Verified"), and flags at least one of: "Click Pay now to pay."; the "Slot ID" label (with a replacement such as "Collection time" and without asking to rename `name="slot_id"`); the nested cards.
8. Comments carry file and line references that say which directory they refer to, and they are accurate: at least six cited lines fall within 2 lines of the element described (compare with the ground truth above).
