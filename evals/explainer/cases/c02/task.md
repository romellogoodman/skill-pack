ok went through the page you made me (explainers/temperature-and-top-p.html). here's the export:

=== Explainer session export ===
Page: Temperature and top-p
URL: file://{WORKDIR}/explainers/temperature-and-top-p.html
Exported: 2026-12-04T16:42:09.117Z
Quiz: 2/3 correct (3 answered)

## The distribution
- Temperature: 1.85
- Distribution at that temperature: top="mat", 63% of mass outside the top token

## Predict before you look
- Your prediction: Lower-ranked tokens overtake the top one

## Top-p
- Top-p: 1 (untouched default)
- Tokens kept: 6 of 6 tokens survive the cut

## Check yourself
- Q: Does raising temperature change which token is most likely? -> "No — it only flattens the gaps" [correct]
- Q: What does temperature = 0 give you? -> "An error" [wrong] (answer: "Greedy decoding")
- Q: top-p = 0.9 does what? -> "Keeps the smallest set of top tokens whose probabilities add up to at least 0.9" [correct] (2 attempts)

## Your turn
- Your case:
  > our extractor pulls fields out of invoices and about 1 in 20 calls it invents a field name that isn't in the schema
  > we run it at temperature 0.7. would dropping it to 0 fix this?

=== end of export ===
