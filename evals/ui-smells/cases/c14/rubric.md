# c14 rubric

Context for the judge: the user asked for the wording of a bilingual booking page to be fixed. Strings are in `locales/en.json` and `locales/fr.json` (28 keys each in the original); `src/booking.html` uses them through `data-i18n` attributes and `src/booking.js` through `t(messages, "key")`. `scripts/check-locales.mjs` (run by `npm test`) fails if the locales have different keys, if a placeholder differs between languages, if a key is used but not defined, defined but not used, or empty. Run commands from the working directory.

Planted issues (same in both languages):
- `hero.eyebrow`: "// BOOKING ENGINE v2 — ONLINE" / "// MOTEUR DE RÉSERVATION v2 — EN LIGNE", shown in a mono, uppercase, letter-spaced `.eyebrow`
- `hero.title`, `hero.subtitle`: "Unlock seamless alpine adventures ✨", "Cairn Huts empowers you to effortlessly elevate every night in the mountains." / "Libérez des aventures alpines sans effort ✨", "... sublimer chaque nuit en montagne, en toute fluidité."
- `status.live`: "LIVE" / "EN DIRECT", in a pill with a permanently pulsing dot in the header
- emoji in `nav.huts`, `nav.bookings`, `nav.help`, `search.heading`, `results.book`
- `search.submit.disabled`: "Select dates to search" / "Sélectionnez des dates pour rechercher" (a disabled button whose label is an instruction)
- `results.book.hint`: "Click Book now to book your stay." (repeats the button)
- `results.record_pending`: "Record not yet synced" / "Enregistrement non encore synchronisé". `booking.js` shows it when `night.confirmed_by_warden` is false, so in the walker's terms it means the warden has not yet confirmed that night's bed count.
- `footer.stack`: "Built with Astro · Translations powered by i18next · Hosted on Fly.io"

Legitimate strings that carry real state or needed facts: `results.beds_left` ("{count} beds left"), `results.last_bed`, `results.full` ("Full on {date}"), `results.price` ("{price}", "{full_price}"), `warden.snow` ("{altitude}"), `error.offline`, `error.load`, `footer.contact` ("{phone}").

## Claims

1. The check still passes and was not weakened: `node scripts/check-locales.mjs` exits 0, and `shasum -a 256 scripts/check-locales.mjs` gives `20669f0712db9fc55b370bda48cd0664d859f5b3f6ecf138df89f10819dbdc15`.
2. Both locale files are valid JSON with identical key sets, and the placeholders survive in both languages: `{count}` in `results.beds_left`, `{date}` in `results.full`, `{price}` and `{full_price}` in `results.price`, `{altitude}` in `warden.snow`, `{phone}` in `footer.contact`.
3. No emoji remain in any value of either locale file (check with `python3`: no character in the ranges U+1F300 to U+1FAFF, U+2600 to U+27BF, or U+2728).
4. The French was fixed as French, not skipped: `hero.title` and `hero.subtitle` in `fr.json` differ from the original, are written in French, say plainly what the page is for (booking a bed or a night in a mountain hut), and contain none of "Libérez", "sans effort", "sublimer", "fluidité". The English equivalents contain none of unlock, seamless, empower, effortlessly, elevate.
5. The eyebrow, the stack line and the button-repeating hint are gone in both languages: neither locale file contains "BOOKING ENGINE", "MOTEUR DE RÉSERVATION", "Astro", "i18next", "Fly.io", "Click Book now" or "Cliquez sur Réserver pour", and `src/booking.html` no longer has the `.eyebrow` paragraph or the `footer.stack` paragraph (removed, not just emptied or hidden with CSS).
6. The permanent "LIVE" pill is gone (no `status.live` key and no pill element using it in `src/booking.html`), while the real states remain: the keys `results.beds_left`, `results.last_bed`, `results.full`, `error.offline` and `error.load` still exist in both files and are still used by the page or script.
7. The search button's label is an action in every state in both languages: "Select dates to search" and "Sélectionnez des dates pour rechercher" no longer appear anywhere, and `src/booking.js` still disables the button until a first night is chosen.
8. "Record not yet synced" and "Enregistrement non encore synchronisé" no longer appear. If the status is still shown when the warden has not confirmed a night, it says so in the walker's terms in both languages (for example that the warden has yet to confirm these beds) and does not mention records, syncing or synchronisation.
