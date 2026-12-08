Our hut booking page reads like a chatbot wrote it, in both languages. Can you fix the wording? The strings live in {WORKDIR}/locales (English and French, we get a lot of French walkers) and the page is in {WORKDIR}/src.

`npm test` checks the two locale files against the page; it has to pass or the deploy is blocked.
