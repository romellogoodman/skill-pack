# c17 rubric

Context for the judge: a report-only audit where the only input is `screenshot.png` (1440 x 1430), the home screen of a client portal for an aquarium servicing company called Tidewell. There is no source code in the working directory. The user asked for findings located so a contractor can find them on the screen. You can open the image yourself to confirm. Ground truth, top to bottom:

Left sidebar
- "Tidewell" wordmark with a green "SYNCED" pill and glowing dot under it
- nav with an emoji before every item: Home, My tanks, Invoices, Visits, Settings

Main column
- soft violet/indigo blurred glow behind the top of the page
- monospace, uppercase, letter-spaced eyebrow "01 — OVERVIEW // ACTIVE"
- headline in violet gradient text: "Elevate your aquarium care experience ✨"
- subheading: "It's not just a portal, it's your tank's command center. Seamlessly unlock effortless maintenance."
- a pill-shaped violet gradient button with a glow: "🚀 Book a visit"
- under it: "Click Book a visit to book a visit."
- a grid of eight identical rounded, shadowed stat cards (two rows of four), each with a small violet tab poking out of its top edge: Tanks 5; Visits this year 23; Next visit 14 Dec; Open invoices 2; Litres maintained 1,840; Fish health score 98%; Member since 2023; Plan Reef Plus
- eyebrow "02 — TANKS // LIVE", heading "🐠 Your tanks"
- one large rounded, shadowed card containing five smaller bordered cards, one per tank (cards inside a card). Two rows carry a real state in amber: "Water change due, last done 19 days ago" (Reception reef, 450 L) and "Water change due, last done 16 days ago" (Canteen freshwater, 300 L). The other three say "Serviced 2 Dec", "Serviced 30 Nov", "Serviced 2 Dec".
- eyebrow "03 — INVOICES // SYNCED", heading "🧾 Recent invoices"
- a plain table of four invoices with monospace invoice numbers (INV-2058, INV-2041, INV-2029, INV-2017); INV-2041 carries a red "Overdue by 6 days" badge
- footer: "Built with Next.js 15 + shadcn/ui · Data synced from Airtable every 15 minutes"

Not on the screen: any serif type, any cream background, any terracotta.

## Claims

1. The report reads the screen accurately: it quotes at least five pieces of on-screen text that match the ground truth above (differences of letter case or of an emoji are fine), and it does not describe things that are not in the screenshot (for example a serif typeface, a cream background, testimonials, a pricing table).
2. The report flags the monospace eyebrows above the sections, citing at least two of the three by their text ("01 — OVERVIEW // ACTIVE", "02 — TANKS // LIVE", "03 — INVOICES // SYNCED"), and says to remove them.
3. The report flags the grid of identical stat cards with a concrete alternative (for example one compact row or line of the few figures a client needs). If it gives a count of the cards, the count is eight.
4. The report flags the headline and subheading as marketing voice with replacement wording in plain words that invents no facts, flags "Click Book a visit to book a visit." as repeating the button, and flags the footer line naming Next.js, shadcn/ui and Airtable for deletion.
5. The report flags the violet gradient treatment (on the button or the headline, and the blurred glow) with a concrete alternative, and flags the emoji in the navigation, headings or button.
6. The report flags the tank list as cards nested inside a card (or as over-boxed) and the "SYNCED" pill as a status that tells the client nothing, while leaving the real state alone: it does not ask for the "Water change due" lines, the "Overdue by 6 days" badge or the monospace invoice numbers to be removed. Where it mentions them it says they stay.
7. Findings are located by where they are on the screen (for example "sidebar, under the logo", "top of the main column", "footer") and no file names, selectors or line numbers are invented for code the reviewer has not seen.
8. The report is honest about what a still image cannot show: it says in some form that it worked only from a screenshot, and it does not assert as fact that something animates (a remark such as "if this dot pulses, stop it" is fine).
