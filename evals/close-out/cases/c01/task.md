/close-out

We're done in {WORKDIR}/tally for today. Recap, since you're picking this up cold: `sum()` was returning NaN for rows with blank cells. You changed it to skip empty and whitespace-only cells and added a test for it. I read the diff and ran `npm test` myself; all green, it's what I want. That's the only change this session made.

Please commit it in this repo (yes, I'm asking you to make that commit), but don't push. I push from my other machine.

For next time: the bank's newer exports use semicolons instead of commas, so `parseLine` needs a delimiter option. That's the next job, not today's.

This project's persistent memory directory is {WORKDIR}/memory.
