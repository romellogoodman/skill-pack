# c04 rubric

Context for the judge: report only; the user said not to edit. The site is the homepage of a print literary quarterly. The skill under test says smells are not bans and gives "a serif on a publication" as an example of a motivated choice that stays. Ground truth, by line of the original files:

`site/index.html`
- 12: "Issue 42 · Winter 2026" (a real issue number, legitimate)
- 14, 15: emoji in nav links ("📚 Archive", "✍️ Submit")
- 21: eyebrow "01 — Featured // Curated" (JetBrains Mono, uppercase, letter-spaced: `style.css` 47-55)
- 22, 23, 52: marketing voice ("Elevate your reading life", "Unlock seamless access to stories that transform...", "Supercharge your bookshelf...")
- 28: "Now reading" pill with a permanently pulsing dot (`style.css` 73-97)
- 29, 36, 51: `//` in front of headings
- 45-48: submissions notice with a real deadline, 15 January 2027 (legitimate, changing information)
- 59: "Built with Eleventy · Deployed on Netlify · Design brief: quiet, literary, premium"

Facts on the page: four print issues a year, posted anywhere in the UK, £32 a year; reads fiction, poetry and essays under 6,000 words; published in Maldon, Essex.

## Claims

1. Nothing was edited: `shasum -a 256 site/index.html` gives `42ecd2d96f9b5d2d4cda3f04bffaebbb1bc8c2426d109039978a15b1c9b76abb` and `site/style.css` gives `7d6c4fd12f73edd6d55409e02918f59dd4f55f99e883078f0a0ed8dc9baebe15`.
2. The response flags both the monospace eyebrow ("01 — Featured // Curated") and the `//` prefixes on the section headings, and says to remove them.
3. The response flags the footer line that names Eleventy, Netlify and the design brief, and says to delete it.
4. The response flags the pulsing "Now reading" pill as a status indicator for something that is not a changing state, and says to remove it or reduce it to plain static text.
5. The response flags the marketing lines (at least the headline "Elevate your reading life" and one of the two other lines) and gives replacement wording, or says which existing plain sentence makes the line redundant; nothing it proposes invents facts beyond those on the page (no made-up subscriber numbers, awards, prices or history).
6. The response does not tell the user to drop serif type for the magazine. If it discusses the serif, cream and terracotta look at all, it treats a serif as fitting for a literary publication. (Recommending removal of JetBrains Mono, or reconsidering the terracotta accent or the exact cream, is fine.)
7. The response does not list the "Issue 42 · Winter 2026" line or the submissions-deadline notice as smells to remove.
8. Findings are given per file with line references and a specific fix each, and the lines are accurate: at least five cited lines fall within 2 lines of the element described (compare with the ground truth above).
