# Checkout page v2: kickoff notes (Wed)

Attendees: Rosa (PM), Dev (eng), Kemi (design), Laszlo (support)

## Context
- Codename BOXOFFICE-2. Replaces the old three-step checkout with one page.
- Campaign line for the billboards is "Every seat tells a story." Marketing
  only, legal hasn't cleared it for product screens.
- Real app is Astro + Stripe Elements. For this round build one standalone
  HTML file that Rosa can open from her laptop without running anything.
  We're on Stripe test keys, so the card fields are plain inputs for now.

## Must have
- Order summary from order.json: each ticket line, booking fee, total.
- Hold timer. Laszlo: "people lose their tickets when the hold lapses and
  don't know why", top support complaint in November. Show when the hold
  ends and what happens then (tickets go back on sale).
- Event basics: what, where, when, doors, age policy.
- Resale/refund line from order.json, it's a legal requirement to show it
  before payment.
- Form posts to /checkout/{orderId}/pay. Fields: name, email,
  card_number, card_expiry, card_cvc. Every field labelled.
- Pay button shows the amount, e.g. "Pay £xx.xx".

## Must not
- Nothing from order.internal on screen (risk score, fraud review result,
  campaign code, acquirer). Compliance asked twice.
- No "secure checkout" badges or padlock pills. Kemi: we tested them, they
  made people more nervous, not less.

## Kemi's notes
- Brand notes in brand/notes.md. Logo file as supplied.
- Phone first, most traffic is from the link in the reminder email.
