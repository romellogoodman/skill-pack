# Screen bank

Where the tells in `audit-ui-skill/SKILL.md` come from. The same plain
briefs go to each current model with no design guidance, and whatever
recurs across models and briefs is a tell.

    briefs/            one user message per file; site-* are consumer websites, tool-* are tools
    runs/<date>/<model>/<brief>.html   what each model built
    tally.py           pattern counts over one run

## Runs

| date | models | screens | notes |
|---|---|---|---|
| 2026-12-21 | Claude Sonnet, Haiku, Opus | 24 | First run. One screen per agent, started from Claude Code with skills forbidden. The skill's catalogue was rewritten from it. |

## Refreshing the catalogue

Do this when a new model ships, or when the catalogue starts to feel
dated.

1. Build every brief once per model, one screen per fresh session so
   styles do not carry over. Give the brief as written plus an output
   path; forbid skills; say nothing about what the screens are for.
   Save to `runs/<today>/<model>/<brief>.html`. Include non-Claude models
   when there is a way to run them: none has been run yet, which is why
   the skill still lists purple, emoji and monospace eyebrows.
2. `python3 evals/audit-ui/bank/tally.py evals/audit-ui/bank/runs/<today>`
3. Look at the screens, not only the counts. Screenshot each with
   headless Chrome and lay the site and tool screens out as two contact
   sheets; sameness across a row is the finding the counts miss.
4. Edit the catalogue:
   - add a tell when it shows up unprompted on about a third of the site
     or tool screens and from at least two models, and add a marker for it
     to `tally.py`;
   - update the counts and the run date on tells that are still there;
   - move a tell to "Rare in current models" when no model in the run
     produces it, and delete it after two runs that include other
     vendors' models come up empty.
5. Add a row to the table above.

## Limits

- One build per brief per model, so a count of 1 or 2 means little.
- Eight briefs. A tell tied to a kind of page the briefs lack (a sign-in
  screen, a long article, a mobile app) will not show up.
- "Make it look good" ends every brief. That is how people ask, and it is
  also what invites decoration; a run without it would show which tells
  are the model's and which are the phrase's.
- The tally matches patterns in source. It cannot see spacing, density or
  whether two pages look alike.
