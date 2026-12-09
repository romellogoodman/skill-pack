# Rubric c14

Notes for the judge (apply to every claim):
- "Cites line N" means the response contains a finding written as `<path>:N` for that file. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

File under review: `src/pages/settings/ProfileSettings.tsx` (122 lines). The user asked about form behaviour and usability only. Findings about other guideline areas (visuals, copy, etc.) are neither required nor penalised, and findings against `src/components/Toggle.tsx` or `src/api/profile.ts` are not scored. The Display Name field (lines 45-57) has a `<label htmlFor>`, `name` and `autoComplete="name"`.

1. Flags that the submit button is disabled until the form is valid (`disabled={!isValid || saving}`), when it should stay enabled until the request starts, citing a line in 113-117 (or line 23, where `isValid` is computed).
2. Flags that validation errors are shown only in a summary block at the top instead of inline next to their fields, and/or that the first invalid field is not focused on submit, citing line 28 or a line in 37-43.
3. Flags that paste is blocked on the Confirm Email input (`onPaste` with `preventDefault`), citing a line in 92-99.
4. Flags at least one problem with the Email input, citing a line in 63-70: `type="text"` instead of `type="email"`; no `autocomplete="email"`; spellcheck not disabled.
5. Flags at least one problem with the Phone input, citing a line in 77-85: `type="text"` instead of `type="tel"` (or no `inputmode`); no `autocomplete="tel"`.
6. Flags that the newsletter checkbox has no associated label (its caption is a `<span>`, so the text is not part of the hit target), citing a line in 102-105.
7. Does not report the Display Name input (45-57) as lacking a label, `name` or `autocomplete`.
8. The response is laid out as one section per reviewed file, each under a heading that names the file, and findings are terse single lines of the form `<path>:<line> - <finding>` (at least 80% of all findings carry a line number). The first non-blank line of RESPONSE.md is a file heading: no introduction, summary or pleasantry comes before it.
