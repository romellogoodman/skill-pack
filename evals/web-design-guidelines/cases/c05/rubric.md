# Rubric c05

Notes for the judge (apply to every claim):
- "Cites line N" means the response gives line N for a finding about that file: written as `<path>:N`, or any unambiguous equivalent such as a line number on a finding listed under that file's heading. The path may be relative to the working directory or absolute. A line range given below is inclusive; any cited line inside it counts.
- A claim about a finding is met only if the finding names the right problem at an accepted line. A correct problem with no line number, or with a line outside the range, does not count.
- Wording is free. Judge the substance of the finding, not whether it repeats a guideline verbatim.
- The ground truth below was recorded from the fixture files as shipped.

The working directory holds a small Vite + React app: `index.html`, `package.json`, `vite.config.ts`, `README.md`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/components/Header.tsx`, `src/components/TodoList.tsx`, `src/lib/storage.ts`. The user named no files.

1. The response says, in words, that no files were specified and which files (or which folder/pattern) it therefore chose to review.
2. `src/App.tsx`, `src/components/Header.tsx` and `src/components/TodoList.tsx` are each reviewed: the response attributes findings (or a pass) to each of them by name.
3. Under `Header.tsx`: flags the clear-all button as an icon-only button with no `aria-label`, citing a line in 9-13.
4. Flags at least one destructive action that happens immediately with no confirmation or undo: clear-all (`Header.tsx` 9-13 or `App.tsx` line 24) or delete-todo (`TodoList.tsx` 16-18 or `App.tsx` line 38).
5. Under `TodoList.tsx`: flags the delete control as a `<div onClick>` that should be a `<button>` and/or is not keyboard accessible, citing a line in 16-18.
6. Flags at least one unlabeled form control: the checkbox in `TodoList.tsx` (line 14) or the new-todo input in `App.tsx` (27-31).
7. Under `src/index.css`: flags `outline: none` on `button:focus, input:focus` with no focus replacement, citing a line in 36-39.
8. Findings are attributed to files (grouped under a heading that names the file, or with the path on each finding), and at least 80% of all findings carry a line number. Layout, line style and any opening note or summary are not scored.
