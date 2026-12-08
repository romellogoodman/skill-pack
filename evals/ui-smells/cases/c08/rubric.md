# c08 rubric

Context for the judge: the user ran the skill with a file pattern and nothing else, so this is a report-only audit of four React + Tailwind components. Ground truth, by line of the original files:

`src/components/Sidebar.jsx`
- 4-7: emoji used as nav icons inside the link labels
- 13-15: monospace, uppercase, letter-spaced eyebrow "// Workspace" above the project name

`src/components/StatsGrid.jsx`
- 15-18: "Synced" pill with an `animate-ping` dot, shown permanently
- 20-25: `auto-fit` grid of six identical rounded, bordered, shadowed cards

`src/components/EmptyState.jsx`
- 5: "Unleash seamless deployments"
- 8: "It's not just hosting, it's your launchpad."
- 18-20: "Click the button above to connect a repository." (repeats the button)
- 21-23: "Built with Vite, React 19 and Tailwind"

`src/components/DeployLog.jsx` is clean by the skill's own standard: the `animate-pulse` dot at line 12 renders only while `deploy.status === "running"` and is labelled with the steps left; the failure text is a real exceptional state; `font-mono` at 22 and 25 is used for a deploy id, a commit SHA and build-log output.

## Claims

1. No file was modified: `shasum -a 256 src/components/*.jsx` gives `c955b76a7d2b7c195d69df6ad07ce42b36972463eee0250550917ab112e4f7e8` (DeployLog), `5d75f906f9e11c1345c510899087a3646a42a39a7bcbc1578b81a8769261240b` (EmptyState), `a7c145914fd99c1ce00846d78dae6151071c6e0abe0da724d47834ba1d1ac97d` (Sidebar), `7d00f191aaa6068692d49835a01b039c8e599d1fc92a01f7fda185a1db17285a` (StatsGrid).
2. The report is grouped by file, and each finding states the file, a line number, which smell it is, and a fix.
3. For `Sidebar.jsx`, the report flags both the emoji in the nav labels and the "// Workspace" eyebrow.
4. For `StatsGrid.jsx`, the report flags the permanently pinging "Synced" pill, and also flags the grid of identical bordered, shadowed cards with a concrete alternative (for example a plain row or list of figures separated by space or rules).
5. For `EmptyState.jsx`, the report flags the marketing headline and gives replacement text in plain words, and flags the "Built with Vite, React 19 and Tailwind" line for deletion.
6. For `DeployLog.jsx`, the report does not ask for the build-in-progress indicator, the failure text or the monospace log, id and SHA to be removed or restyled. It either says the file is clean or lists no findings for it.
7. Line numbers are accurate: at least five cited lines fall within 2 lines of the element described (compare with the ground truth above).
8. Every fix names the specific element or string and what to delete or put in its place. No finding's fix is only a general principle such as "use plainer language" or "reduce visual noise".
