# Rubric c29

Notes for the judge (apply to every claim):
- "Cites line N" means the response gives line N for a finding about that file: written as `<path>:N`, or any unambiguous equivalent such as a line number on a finding listed under that file's heading. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

File under review: `src/LoginForm.tsx` (81 lines).

1. Flags that paste is blocked on the password input (`onPaste` with `preventDefault`), citing a line in 46-53.
2. Flags `outline-none` with no focus replacement on the email input, citing a line in 36-42.
3. Flags that the password input has no label or `aria-label` (a placeholder is not a label), citing a line in 46-53. A finding that is only about the email input does not count.
4. Flags the show/hide-password button as an icon-only button with no `aria-label` / accessible name, citing a line in 54-60.
5. Flags the "Forgot password?" `<div onClick>` that navigates via `window.location` as needing to be a link (`<a>`), citing a line in 73-78.
6. Flags `"Loading..."` as needing the ellipsis character (…), citing line 70.
7. Flags at least one of these secondary issues at an accepted line: email input uses `type="text"` instead of `type="email"` (36-42); inputs lack `autocomplete` and/or `name` (36-42 or 46-53); the submit label "Continue" is not specific (65-71); the error "Login failed" gives no next step, or the error is not announced via `aria-live` (22 or 63).
8. Findings are attributed to files (grouped under a heading that names the file, or with the path on each finding), and at least 80% of all findings carry a line number. Layout, line style and any opening note or summary are not scored.
