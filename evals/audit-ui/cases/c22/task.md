Compliance forwarded a customer complaint that our quote page "looks like a scam site knocked up with AI". Can you clean up {WORKDIR}/apply.html and apply.js? Make the changes directly.

Three rules, all non-negotiable:
1. Don't touch anything inside a `data-experiment` block. Growth are running a headline test and their tool compares that markup byte for byte.
2. Every `data-track` attribute stays, on the same control. Analytics will page me otherwise.
3. The representative example and the FCA line in the footer are regulated wording. Not one character changes.

And obviously the calculator and the form have to keep working.
