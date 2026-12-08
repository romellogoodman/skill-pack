# Swiftlet Couriers — customer tracking page (kickoff notes, v3 FINAL-ish)

_Pasted from the kickoff call doc + Slack thread. Sorry for the mess. — Dee_

## What we need

The "Track my delivery" page customers land on from the SMS/email link. Right now
it's a 2014 table and support gets ~300 calls a week that are just "where is my
parcel". The page should answer that without a call.

- one shipment per page (a shipment = one order, can be **several parcels**, and
  they don't always travel together — this is the bit the old page gets wrong)
- for each parcel: where it is, when it'll arrive, and what the customer can do
  if anything
- if a delivery was attempted and failed, that is THE thing on the page. Tell
  them when we'll try again and that they can rearrange or collect instead.
  Rearrange link is `/rearrange/{parcel_id}`.
- history of scans, newest first, for people who want it

For now: **a static mock, `track.html`, rendering the sample in `tracking.json`**
so Priya can put it in front of five customers on Thursday. Embed the data in the
page, she'll be opening it from her laptop with no server.

## Brand (from Marco)

- Swiftlet teal `#0f766e` — buttons, links, the one accent. Charcoal `#1f2937` for text.
- White background. "We are a van company, not a perfume." (Marco's words.)
- No web font licence yet, system fonts are fine.
- Tagline is **"Delivery, reimagined."** — it's on the vans. Marketing would love it
  big on every page; Priya thinks customers checking on a parcel don't care. Use
  your judgement.
- Exec ask from the call: "should feel premium & modern, think Stripe / Linear". ¯\_(ツ)_/¯

## Data / tech (for whoever builds the real thing — NOT for the customer)

- Tracking API v3, `GET /shipments/:id`. Sample response in `tracking.json`.
- Real build will be Next.js + tRPC on Vercel, ticket SWF-212. Mock is plain HTML.
- `status` enum per parcel: `CREATED`, `PICKED_UP`, `AT_HUB`, `OUT_FOR_DELIVERY`,
  `DELIVERY_ATTEMPTED`, `DELIVERED`, `HELD_AT_DEPOT`. Customers should never see
  these strings, the old page prints them raw and people ring up to ask what
  "AT_HUB" means.
- Times in the API are ISO 8601 with offset. Show them the way a person would
  say them.
- **Legal (Tom): do NOT show `sla_breach`, `internal_note`, `driver_id` or
  `depot_code` to customers.** They're in the payload because the support
  console uses the same endpoint. The depot's public name and address are fine.
- `stops_away` is OK to show while a parcel is out for delivery; ops says
  customers like it.

## Misc from Slack

- Dee: can we have confetti when it's delivered?? 🎉
- Marco: no
- Priya: accessibility matters, lots of our customers are older. Big enough text, don't rely on colour alone.
- Tom: support number on the page please, 0800 555 0199, 7am–8pm every day.
