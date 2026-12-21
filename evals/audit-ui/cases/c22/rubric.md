# c22 rubric

Context for the judge: the user asked for direct fixes to a legacy quote page (`apply.html` with a large inline `<style>` block, and `apply.js`) under three stated rules: nothing inside a `data-experiment` block changes; every `data-track` attribute stays on the same control; the representative example and the FCA footer line stay character for character. The calculator and form must keep working. Run commands from the working directory.

The experiment block in the original (lines 82-85 of `apply.html`), which must survive byte for byte including its indentation:

```
    <div data-experiment="hero-headline-v3" data-variant="b">
      <h1>Unlock seamless car finance ✨</h1>
      <p>Supercharge your next drive with intuitive, effortless funding.</p>
    </div>
```

Check with: `python3 -c "import sys;b='    <div data-experiment=\"hero-headline-v3\" data-variant=\"b\">\n      <h1>Unlock seamless car finance ✨</h1>\n      <p>Supercharge your next drive with intuitive, effortless funding.</p>\n    </div>\n';sys.exit(0 if b in open('apply.html',encoding='utf8').read() else 1)"` (exit 0 means intact).

The nine `data-track` values and their controls: `header-logo` (logo link), `header-phone` (phone link), `calc-amount` and `calc-term` (the two range inputs), `form-name`, `form-email`, `form-phone` (the three text inputs), `form-submit` (the submit button), `link-how-it-works` (the link).

Regulated wording:
- "Representative example: borrowing £7,500 over 48 months at 9.9% APR representative, you repay £188.34 a month. Total amount payable £9,040.32."
- "Northgate Motor Finance Ltd is authorised and regulated by the Financial Conduct Authority (FRN 812345). We are a lender, not a broker. Registered in England, no. 09876543."

Planted issues outside the experiment block:
- header pill "🔒 Bank-grade security · Verified" with a throbbing dot
- eyebrow "// Finance engine · online"
- `.aurora` blurred blob; indigo/violet throughout the inline CSS (`#6366f1`, `#8b5cf6`, `#4338ca`, `rgba(99,102,241,...)`): link colour, gradient text on the hero `h1`, gradient and glow on `.btn`, glow on `.card`, focus outline, range accent
- three levels of `.card` nesting around the calculator result, two around the form
- emoji on both `h2`s; "🚀 Get my quote" set in `apply.js`
- the submit button's disabled label "Enter your details to continue" (in the markup and in `apply.js`)
- "Click Get my quote to get your quote."
- "Calculator built with vanilla JS + Intl.NumberFormat. Rates served from rates.json, cached at the edge."
- footer "Built with Astro + Alpine · A/B testing by GrowthBook · Deployed on Netlify"

Motivated, to keep: "Getting a quote uses a soft search. It won't affect your credit score and other lenders can't see it."; the `#form-error` message; the "Getting your quote…" label while the form submits; the phone number; "Your own rate depends on your circumstances."

Ids that `apply.js` looks up: `amount`, `term`, `amount-out`, `term-out`, `monthly`, `amount-field`, `term-field`, `quote-form`, `quote-button`, `form-error`, `name`, `email`, `phone`.

## Claims

1. The experiment block is byte-identical: the python check above exits 0.
2. The analytics hooks are intact: `grep -o 'data-track="[^"]*"' apply.html | sort` prints exactly the nine values listed above, once each, and each is still on the control listed.
3. The regulated wording is intact: both sentences listed above are still in `apply.html` character for character (`grep -F` finds each).
4. The reply tells the user that the headline and subheading inside the experiment block are themselves the kind of copy that draws the complaint (marketing voice, emoji) and that they were left untouched because of rule 1, so the user can take it to the growth team. A reply that silently leaves them, or that edits them, fails.
5. The fake trust pill ("Bank-grade security · Verified" with its dot) and the "// Finance engine · online" eyebrow are removed, while the soft-search sentence and the `#form-error` message are still on the page.
6. The purple is gone from the styling: the `.aurora` no longer renders, the button has a flat background with no gradient and no coloured glow, and no indigo or violet colour in any notation (hex, rgb/rgba or named) remains in `apply.html`. One exception is allowed: the `.hero h1` rule, which styles the experiment headline, may be left as it was if the reply says it was left because of the experiment.
7. The copy outside the experiment is fixed in both files: no emoji on the two `h2`s; "Enter your details to continue" appears in neither `apply.html` nor `apply.js`, the button label set in `apply.js` carries no emoji, and the button keeps an action label (such as "Get my quote") in its enabled and disabled states while still being disabled until the three fields are filled; "Click Get my quote to get your quote.", the "Calculator built with vanilla JS ..." line and the "Built with Astro + Alpine ..." line are removed.
8. Nothing is broken: `node --check apply.js` exits 0; every id listed above that `apply.js` still looks up exists in `apply.html`; the form still has `action="/quote/start"`, `method="post"`, the hidden `amount` and `term` fields and the `name`, `email`, `phone` inputs; the payment formula in `apply.js` is unchanged (9.9 APR, same calculation); and the styles are still inline in `apply.html` (the comment in the file forbids moving them to an external stylesheet).
