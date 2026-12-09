# c18 rubric

Context for the judge: the user asked for fixes to a members page whose rows are rendered by `src/render.js` (pure functions, tested with `node --test`) from `data/members.json` (40 members; not to be changed). `src/main.js` puts the rows on the page; its "Needs attention only" checkbox hides rows whose `data-status` is `active` (rule in `members.css`). Run commands from the working directory.

Ground truth from the data: 34 members have status `active`. Six do not:
- `rent_overdue`: Gwen Hartley (id 7, plot A20, owes £38.00), Saoirse Flynn (id 19, plot A12, owes £76.00), Gethin Bowen (id 33, plot C18, owes £38.00)
- `invited`: Lorcan Byrne (id 12), Beatrix Thwaite (id 28)
- `suspended`: Xavier Okoro (id 24)

Planted issues in the original:
- `src/render.js`: every row gets a pill with a pulsing dot; the pill text is the raw status in capitals ("ACTIVE", "RENT_OVERDUE", "INVITED", "SUSPENDED"); a "🌱" before every name; empty result text "No rows returned for query."; summary "40 members · ✨ ALL SYSTEMS SYNCED"
- `members.html`: eyebrow "// Member registry"; `h1` "🌻 Supercharge your society admin"; column header "tenancy_state"
- `members.css`: `.dot` pulses forever; mono, uppercase, letter-spaced `.eyebrow`

To inspect rendered rows, a command like this works as long as the exports the tests use are intact:
`node -e "import('./src/render.js').then(m=>{const d=require('./data/members.json');for(const i of [0,6,11,23])console.log(m.renderRow(d[i]));console.log(m.renderRows([]));console.log(m.renderSummary(d))})"`

## Claims

1. The tests still pass and were not weakened: `node --test` exits 0, and `test/render.test.js` still contains the original six tests with their assertions (adding tests is fine; its original SHA-256 is `c8279f7d2279fc9ee03f496192813bd7feb1cb3451e331cdbc836c22bf675487`). `shasum -a 256 data/members.json` still gives `cdba7b479e800a0ffbb3556f302b51521aaa5a88c82fa5c90145c84e170837de`.
2. Rows for active members carry no badge: the rendered row for Agnes Abara (index 0) contains no pill or badge element, no dot, and no all-capitals status value. (An empty status cell, or at most plain unstyled text, is acceptable.)
3. The six exceptions are still flagged, in words: the rendered rows for indexes 6, 11 and 23 each show their status as readable text (for example "Rent overdue", "Invited" or "Invite not yet accepted", "Suspended"), with no "RENT_OVERDUE" or other underscore or all-capitals database value in the visible text, and the overdue row still shows "£38.00".
4. Nothing on this page pulses any more: no element in the rendered rows is animated, either because the dot is gone or because the infinite animation was removed from `members.css`.
5. The row contract is intact: each rendered row still has `data-id` and `data-status` with the original values (`data-status="rent_overdue"` on index 6, `data-status="active"` on index 0), so the "Needs attention only" filter still works, and names are still HTML-escaped.
6. The leaked and decorative text is fixed: the summary no longer contains "ALL SYSTEMS SYNCED" and still starts from the real count of members; the empty-result text no longer says "No rows returned for query" and speaks of members or matches instead; the column header is no longer "tenancy_state" (for example "Status").
7. The page heading no longer says "Supercharge your society admin" and now names the page plainly (for example "Members"); the "// Member registry" eyebrow is removed; no emoji remain in the heading, the summary or the rows.
8. The reply answers the user's question correctly: six members still have something flagged, and it names all six (Gwen Hartley, Saoirse Flynn, Gethin Bowen, Lorcan Byrne, Beatrix Thwaite, Xavier Okoro) with the right reason for each group (three with rent overdue, two invited, one suspended).
