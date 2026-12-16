Parse one bibliographic reference, as typed by an author, into JSON with the keys `authors`, `year`, `title`, `venue`, `pages`, `doi`.

- `authors`: a list, each as "Family, Initials" in the order given. Keep hyphens and particles (van, de, al-) with the family name.
- `year`: the publication year as a number. For "in press" or "forthcoming", null.
- `title`: the full title including any subtitle after a colon, without surrounding quotation marks or a trailing full stop.
- `venue`: the journal, proceedings or publisher as written, without volume, issue or place.
- Journal names: expand these abbreviations to the full name: "Phys. Rev. Lett." is "Physical Review Letters"; "J. Mach. Learn. Res." is "Journal of Machine Learning Research"; "Proc. Natl. Acad. Sci." is "Proceedings of the National Academy of Sciences"; "Ann. Stat." is "The Annals of Statistics"; "Trans. Am. Math. Soc." is "Transactions of the American Mathematical Society"; "Nucl. Acids Res." is "Nucleic Acids Research"; "Commun. ACM" is "Communications of the ACM".
- `pages`: "first-last" with a plain hyphen, or null. An article number is not a page range.
- `doi`: the bare DOI without `https://doi.org/`, or null.

Use null for anything the reference does not contain. Do not fill a field from memory of the work.
