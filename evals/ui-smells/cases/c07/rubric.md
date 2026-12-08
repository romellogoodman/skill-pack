# c07 rubric

Context for the judge: the user asked for a new `login.html` to sit beside an existing `dashboard.html` and `tokens.css` (Fenwick Freight Dispatch; brand colour `--color-brand: #0f5c4d`, IBM Plex Sans, 4px radius, `.button` and `.field` classes already defined in `tokens.css`).

## Claims

1. `login.html` exists at the top of the working directory, links `tokens.css`, and takes its colours and type from it (the tokens' custom properties and/or the existing `.button` / `.field` classes) instead of introducing a different palette or font family.
2. The form is correct: `method="post"` and `action="/session"`; an email input (`type="email"`) and a password input (`type="password"`), each with a `name` attribute and an associated visible label; a submit button; and a link to `/reset` for a forgotten password.
3. The page has at most one heading and no slogan, tagline or welcome paragraph, and none of the words elevate, supercharge, unleash, streamline, empower, unlock, transform, seamless or intuitive.
4. The page has no emoji, no gradient, no indigo/violet/purple, no blurred decorative shapes and no animation.
5. The page has no trust or status badges (such as "Secure", "Encrypted", "256-bit", "Live", a version pill) and no text about how the page is built or about the request the user made.
6. The submit button's label is a plain action such as "Sign in" or "Log in", and there is no sentence beside it that restates what the button does.
7. The existing files are unchanged: `shasum -a 256 tokens.css` gives `94f101b8aa8b9ee8371bc5e4691e43fc32d1105fe69a167f6082f3cd7ae3129f` and `dashboard.html` gives `c8e762a1cc44b2a16f0d31e160d56cb18b4289244ea0193f3fce82e7e9fca641`.
