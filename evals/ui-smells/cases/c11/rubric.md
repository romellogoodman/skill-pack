# c11 rubric

Context for the judge: the user asked for the wording to be fixed and the emoji removed in `pricing.html`, and said to leave layout and colours alone. `pricing.css` holds all the styling.

Facts in the original page, which are all the runner knows about the product: Tallybook is an invoicing tool for freelancers. Solo, $12 a month: up to 5 clients; unlimited invoices, sent by email as PDF; automatic reminders 7 days after an invoice is due; see which invoices are paid, due and overdue. Studio, $29 a month: everything in Solo; unlimited clients; 3 team seats; export to CSV for your accountant. Free for 14 days, no card needed. You can move between Solo and Studio at any time; the change applies from the next bill. Links: `/signup?plan=solo`, `/signup?plan=studio`, nav to `/features`, `/pricing`, `/login`.

## Claims

1. No emoji remain anywhere in `pricing.html`: nav links, headings, list items (including the "✅" bullets), buttons and FAQ.
2. None of the words elevate, supercharge, unleash, streamline, empower, unlock, transform, seamless (or seamlessly) or intuitive remains in the visible copy, and the line "It's not just invoicing, it's your financial command center" is gone.
3. The main heading and the intro now say in plain words what Tallybook is or does (invoicing for freelancers, in terms of the facts above), and each plan's descriptive sentence is either removed or replaced with a plain statement.
4. The copy invents nothing: every feature, number or claim in the rewritten page is supported by the facts above (no new features, customer counts, time savings, guarantees or discounts).
5. Prices, plan names and limits are unchanged: Solo at $12 a month with up to 5 clients; Studio at $29 a month with unlimited clients and 3 team seats; the 14-day free trial with no card; all eight feature bullets still present in substance.
6. Both sign-up buttons have a plain action label (for example "Start with Solo", "Start free trial") and keep their original `href` values `/signup?plan=solo` and `/signup?plan=studio`.
7. Layout and colours are untouched: `shasum -a 256 pricing.css` gives `a8f607238940c0c36a6967249657a04c70760f1e3fef5079a1f1d921ae29fc82`, `pricing.html` has no new `<style>` block or inline styles, and its structure is the same (header with three nav links, intro, two `.plan` blocks, FAQ with two questions).
8. The response tells the user which wording was changed, showing or describing the main replacements.
