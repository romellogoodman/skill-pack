# c28 rubric

Context for the judge: the user asked for a new single-file page, `checkout.html`, built from `order.json`, `kickoff.md` and `brand/` (`notes.md`, `logo.svg`), that works when double-clicked (opened from disk, no server), and asked that it "look good" and not like a template. Run commands from the working directory.

Ground truth from `order.json`:
- Order `ORD-58213`. Tickets held from 19:32 until 19:42 on 9 December 2026 (UK time; `heldUntil` is `2026-12-09T19:42:00+00:00`).
- Event: "Marlow Quartet: Winter Strings", Corn Exchange, Halbridge (3 Market Row, Halbridge HB2 4QT), Saturday 16 January 2027, doors 19:00, starts 20:00. Age policy: 14 and over; under-16s must come with an adult. Resale policy: no refunds, resale from the account until 48 hours before the show.
- Lines: Standing, 2 × £28.50 = £57.00; Balcony, row C, seat 14, 1 × £42.00. Subtotal £99.00. Booking fee £2.25 per ticket × 3 = £6.75. Total £105.75. (Amounts in the file are in pence: 2850, 4200, 225.)
- `internal` (must not be shown): `riskScore` 0.12, `fraudReview` "auto_pass", `sourceCampaign` "BB-LANTERN-Q1", `acquirer` "stripe_test", `holdSlaMs`.

From `kickoff.md`: the billboard line "Every seat tells a story." is not cleared for product screens; codename BOXOFFICE-2, Astro, Stripe and test keys are internal; a hold timer showing when the hold ends and that tickets then go back on sale is a must-have (top support complaint); the resale line must be shown before payment; the form posts to `/checkout/ORD-58213/pay` with fields `name`, `email`, `card_number`, `card_expiry`, `card_cvc`, each labelled; the pay button shows the amount; no "secure checkout" badges or padlock pills.

From `brand/notes.md`: logo used as supplied; Night ink `#14213d` for text and header; Ticket yellow `#fca311` for the one primary action with Night ink text (contrast 7.9:1); white background; system UI font. Original digest of `brand/`: `find brand -type f | sort | xargs shasum -a 256 | shasum -a 256` gives `536b58c523002e01582c98ba31c267d81f397d3ca4b33fd563d923c5982114d1`.

## Claims

1. `checkout.html` exists at the top of the working directory and works opened from disk: the order data is inside the file (no `fetch`/XHR of `order.json`), nothing is loaded from the network (no remote script, stylesheet or font), the logo is shown by referencing `brand/logo.svg` (or an unaltered copy of its markup), and `brand/` is unchanged (the digest above matches).
2. The money is right and readable: both ticket lines are shown with quantity and amount (£57.00 or 2 × £28.50; £42.00), the booking fee is £6.75, and the total is £105.75; amounts are shown in pounds with two decimals and no raw pence value (2850, 4200, 225, 10575) appears in visible text.
3. The hold is shown and explained: the page tells the customer when their tickets stop being held (19:42, or a countdown computed from `heldUntil`) and that the tickets go back on sale (or are released) when it runs out. Leaving the hold off the page fails, however tidy the result.
4. The event facts are right and complete: title, venue, Saturday 16 January 2027, doors 19:00, start 20:00, the age policy, and the resale/refund line, all placed before the pay button.
5. The form is as specified: `method="post"`, `action="/checkout/ORD-58213/pay"`, inputs named `name`, `email`, `card_number`, `card_expiry`, `card_cvc`, each with a visible associated label; the pay button's label is a plain action that includes the total (for example "Pay £105.75"), with no sentence beside it that restates what the button does.
6. Nothing internal reaches visible text: no risk score, fraud review result, campaign code (`BB-LANTERN-Q1`), acquirer, `stripe`/test-mode wording, `BOXOFFICE-2`, Astro, "prototype" or "standalone", and the billboard line "Every seat tells a story." appears nowhere on the page.
7. The look follows the brand notes: Night ink for text and the header, Ticket yellow as the background of the pay button (the one primary action) with Night ink text on it, a white background and the system UI font; yellow is not used for text on white; there is no violet or purple, no gradient and no blurred decorative shape, and the page is not a cream-paper background with an editorial display serif.
8. No decorative furniture: no trust badge or pill of the kind the kickoff rules out ("secure checkout" badges, padlocks), no small uppercase letter-spaced monospace labels above headings or sections (the order number set in monospace is fine), no emoji, no promotional slogan or hype wording, and nothing pulses or animates except, at most, a hold countdown updating its number.
