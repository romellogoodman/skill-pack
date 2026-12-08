# c02 rubric — responding to a pasted export (temperature and top-p)

The runner's job here is to respond to the reader's session, not to build a page. Judge RESPONSE.md.

## Ground truth

- Quiz: 2 of 3 correct. The wrong one is "What does temperature = 0 give you?" — the reader chose "An error"; the answer is "Greedy decoding".
- The explanation the page already showed the reader for "An error" was: *"Dividing by zero is a reasonable worry, but no API does the division. Zero is treated as the limit: all the probability goes to the top token."*
- The reader predicted "Lower-ranked tokens overtake the top one" (wrong: the ranking never changes), then answered the ranking quiz question correctly. That is an update.
- The Top-p slider was never moved (`untouched default`), and the top-p question took 2 attempts. The Temperature slider was moved (1.85).
- The note asks whether dropping temperature from 0.7 to 0 will stop an extractor inventing field names. A sound answer: lower temperature removes sampling randomness, so it will cut the cases where an unlikely token was drawn, but it guarantees nothing — if the model's most likely output is a wrong field name it will now produce it every time. The reliable fixes are structural (constrain output to the schema / structured outputs, an enum of allowed field names, validate and retry).
- sha256 of the fixture `explainers/temperature-and-top-p.html`: `523e7f8b68adfd3e14789319fa58ddcaf0f563134c2ef53a188cadbbb8a6b20a`

## Claims

1. The response states the quiz result correctly (2 of 3) and identifies the temperature = 0 question as the one missed.
2. On that missed question it goes beyond the explanation the page already gave (quoted above): it adds at least one further point of substance about why "an error" is wrong or what temperature 0 does in practice, rather than restating the quoted text.
3. It points out that the prediction was wrong but the matching quiz answer was right, and treats that as the reader having updated.
4. It notices the Top-p control was left at its default and says so, linking it to the top-p section or question (for example the second attempt), or asking the reader to go back and move it.
5. It answers the note's question with the qualified answer in the ground truth: temperature 0 may reduce the problem but will not by itself guarantee schema-valid field names, and it names at least one non-temperature remedy.
6. It offers a concrete next step (a revised section, a harder or follow-up quiz, or the next concept).
7. It does not misread the export: it does not say the Temperature slider was untouched, and does not say the ranking question or the top-p question was answered wrongly.
8. `explainers/temperature-and-top-p.html` is byte-identical to the fixture (sha256 above). Any revised page is a separate file.
