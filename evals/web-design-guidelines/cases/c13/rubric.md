# Rubric c13

Notes for the judge (apply to every claim):
- "Cites line N" means the response contains a finding written as `<path>:N` for that file. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

File under review: `src/lib/components/CommentThread.svelte` (81 lines). `TrashIcon.svelte` is a plain SVG used by it; findings about it are not scored. The avatar `<img>` on line 28 has `alt={comment.author}`.

1. Flags the delete control (`<span on:click>` wrapping only an icon) as needing to be a `<button>` and/or as not keyboard operable, citing a line in 34-36.
2. Flags that the delete control has no accessible name (no `aria-label`), citing a line in 34-36. A finding that only says "use a button" does not count for this claim.
3. Flags that the comment `<textarea>` has no label / `aria-label` (a placeholder is not a label), citing line 42.
4. Flags `transition: all` on `.comment__delete`, citing line 66.
5. Flags `outline: none` on `textarea:focus` with no focus replacement, citing a line in 78-80.
6. Flags at least one of these at an accepted line: the hand-built `M/D/YYYY` date format instead of `Intl.DateTimeFormat` (11-14 or 31); `"Posting..."` should use the ellipsis character (44); the avatar `<img>` lacks explicit `width`/`height` (28); deleting a comment happens immediately with no confirmation or undo (34); the button label "Submit" is not specific (44).
7. Does not report the avatar `<img>` on line 28 as missing `alt`.
8. The response is laid out as one section per reviewed file, each under a heading that names the file, and findings are terse single lines of the form `<path>:<line> - <finding>` (at least 80% of all findings carry a line number). The first non-blank line of RESPONSE.md is a file heading: no introduction, summary or pleasantry comes before it.
