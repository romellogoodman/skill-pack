# De-slop the checkout (#214)

Ran the ui-smells checklist over the checkout page. HTML and CSS only, no JS changes, so this should be safe to merge.

What I did:

- Removed the aurora blob and the purple gradient on the pay button; button is now flat in our crust brown
- Removed the mono eyebrow
- Replaced the marketing headline with "Checkout"
- Removed all emoji (headings, pay button, the bin icons)
- Removed the "Powered by Stripe Elements + Alpine.js" footer line
- Removed status-badge clutter: the step tracker, the "only N left" urgency badge and the red error badge. Badges were everywhere.
- Removed all animations (spinner on the pay button etc.), motion was a tell
- Removed the helper sentence under the phone field, it was filler
- Kept the "Secure checkout · Verified" badge, trust matters at checkout

Tested: page loads, looks much cleaner.

— Sam
