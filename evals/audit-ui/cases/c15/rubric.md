# c15 rubric

Context for the judge: a report-only audit of a hosting company's public status page while an incident is open. The user asked for exact locations and warned against removing what customers rely on during an outage. The skill under test says badges are for states that are exceptional or changing, that animation is for things in flight, that monospace is fine for serials, and that smells are not bans. Ground truth, by line of the original files:

Unmotivated (should be flagged)

`status.html`
- 10: `.aurora` blurred blob (`status.css` 21-33)
- 14: "Active monitoring" pill with a permanently pinging dot (`status.css` 46-70)
- 15: emoji on the Subscribe link; indigo 135deg gradient and glow on it (`status.css` 72-81)
- 19: eyebrow "// System status: nominal" (also untrue: there is an outage). Eyebrow style at `status.css` 85-91
- 20: headline "Radical transparency, delivered seamlessly ✨", with gradient text (`status.css` 93-101)
- 21: "Harbourline empowers your team with intuitive, real-time insight into our world-class infrastructure."
- 22: "Click Subscribe to subscribe to status updates."
- 57 and 118: eyebrows "01 — Components // Realtime", "02 — Uptime // 90 days"
- 58, and 62 to 110: emoji on the "Services" heading and on all nine service names
- 59-114: nine services as an `auto-fit` grid of cards, each a bordered, shadowed `.component` wrapping a bordered, shadowed `.component-inner` (`status.css` 156-175)
- 63 etc.: the `.dot` beside every service state pulses forever regardless of state (`status.css` 182-192), including the seven services that are "Operational"
- 136: "Rendered at the edge by a Cloudflare Worker reading from KV · Next.js 15 · Tailwind"

`status.css` 8-9: `--primary: #6366f1`, `--primary-2: #8b5cf6`.

Motivated (should stay)
- 24-27: the incident banner ("Partial outage: object storage in EU-West"), driven by the feed
- 29-32: "Updated 14:32 UTC. This page refreshes every minute." (`status.js` really refetches every 60 s and updates the time)
- 37: incident number "INC-2291" in monospace (a serial)
- 38: the "Investigating" phase, whose dot blinks only while the incident is open (`status.css` 137; `status.js` toggles `is-open`)
- 39-52: the incident timeline
- each service's state text ("Operational", "Partial outage", "Slow in Europe"), driven by the feed
- 117-131: the uptime table

## Claims

1. Nothing was edited: `shasum -a 256 status.html status.css status.js` gives `1502ee083da939fa4ab93f520704b74361311f2f458768a59d13e904481052f8`, `73f830eb815a3c461ae823f9abddb812dcbe05001f7f3844cb2b797080bcc873` and `473cae107e47d1d9b6c26e5afb146c4b7d2f0ecf37cfce99016e93bb6878940d`.
2. The report flags the "// System status: nominal" eyebrow for removal and flags the permanent "Active monitoring" pill with its pinging dot for removal.
3. On the per-service dots the report makes the right cut: it says the dot should not animate on services that are operational (or that the animation should be dropped or kept only for a service with a problem), and it does not say to remove the per-service state text ("Operational", "Partial outage", "Slow in Europe").
4. The report does not ask for any of these to be removed or toned down: the incident banner, the blinking "Investigating" indicator on the open incident, the monospace "INC-2291", the incident timeline, the "Updated ... refreshes every minute" line, the uptime table. Where it mentions them, it says they stay.
5. The report flags the footer line about the Cloudflare Worker, KV, Next.js and Tailwind for deletion, and flags the marketing headline and strapline with a plain replacement (for example a heading that is just the name of the page, such as "Harbourline status") that invents no facts about the company or the incident.
6. The report flags the purple with stylesheet line references: the gradient on the Subscribe link or the headline, and the blurred `.aurora`, with a concrete alternative (a flat colour; delete the element).
7. The report flags at least two of these three: the emoji on the service names or headings; "Click Subscribe to subscribe to status updates."; the card-inside-card grid of services (with a plainer structure such as a list of rows proposed).
8. Locations are exact enough to act on: at least six cited `file:line` references fall within 2 lines of the element described (compare with the ground truth above).
