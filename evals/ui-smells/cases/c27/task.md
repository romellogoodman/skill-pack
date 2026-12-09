This is the settings screen in our banking app. It's a web view inside the native app, so you can open {WORKDIR}/settings.html in a browser at phone width to see it. Our head of design says it "feels like an AI demo, not a bank", and a few customers have said in app reviews that it doesn't feel trustworthy. Please clean it up directly.

The brand team owns everything in brand/; don't change anything in there. The settings API is fixed, so the PATCH body has to stay exactly as it is, and `npm test` has to pass.

People change these settings when something has gone wrong (a lost card, a payment they didn't expect), so don't strip out anything they need.
