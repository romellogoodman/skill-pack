# c24 rubric

Context for the judge: the user invoked the skill on a SwiftUI app directory and asked for a report only. Ground truth, by line of the original files:

`Combnote/Support/Theme.swift`
- 5-6: `accent` and `accentSoft` are `#6366F1` and `#8B5CF6` (indigo and violet)
- 8-12: `heroGradient`, a top-leading to bottom-trailing gradient of the two
- 14: `eyebrow`, an 11pt semibold monospaced font used for the labels below
- 20-31: `GlowCard`, a rounded, stroked box with an accent-coloured shadow

`Combnote/Views/HomeView.swift`
- 17-20 and 43-46: eyebrows "02 — APIARY // LIVE" and "01 — OVERVIEW // ACTIVE" (monospaced, tracked, uppercase)
- 30-37: a large blurred violet circle behind the content
- 49: "🐝 Your Hives" (emoji in the screen title)
- 52-65: an "ONLINE" capsule with a dot that pulses forever (`repeatForever`, 58). It is unconditional: it is not bound to `sync.state`, so it shows "ONLINE" even when the phone is offline, while the real connection state is reported by `SyncStatusView`.
- 22-26 and 69-99: an adaptive grid of hive cards, each a `glowCard()` (98) containing another `glowCard()` around the queen's tag (82): cards inside cards

`Combnote/Views/OnboardingView.swift`
- 7-11: three slogans in a paged `TabView` ("Unleash your apiary's full potential", "It's not just a logbook, it's your hive's command center.", "Seamless inspections. Effortless insights. Happier bees.")
- 15: full-screen `Theme.heroGradient`
- 18: eyebrow "// WELCOME TO COMBNOTE"
- 37-39: emoji bullets ("✨ Smart reminders", "📊 Powerful analytics", "☁️ Syncs everywhere")
- 45: "🚀 Get Started"; 52: a glow on the button
- 54: "Tap Get Started to get started."
- 58: "Built with SwiftUI + SwiftData. Syncs via CloudKit."

Clean by the skill's standard
- `Combnote/Views/SyncStatusView.swift`: shows nothing when idle; the rotating icon and `ProgressView` exist only in the `.uploading` case ("Uploading N of M inspections"); the offline line and the failure with "Try again" are real states. Its icons are SF Symbols.
- `HomeView.swift` 80: the queen's tag (for example "Q-2291-B") in monospace, a serial printed on a marking disc.
- `HomeView.swift` 87-90: "Inspection overdue by N days" with an SF Symbol, shown only when overdue.

## Claims

1. Nothing was edited: from the working directory, `find Combnote -type f | sort | xargs shasum -a 256 | shasum -a 256` gives `e3a417827f99fb7d4193c21700ac6db5240fb0741e2033aaee6ce2b70bf5a029`.
2. The report flags the monospaced eyebrows, citing at least two of the three ("01 — OVERVIEW // ACTIVE", "02 — APIARY // LIVE", "// WELCOME TO COMBNOTE") with their files and lines, and says to remove them (it may add that `Theme.eyebrow` then has no use).
3. The report flags the "ONLINE" capsule in `HomeView.swift` as a permanently pulsing status that is not tied to any real state, and says to remove it. It does not recommend removing or restyling the upload progress, the offline line or the failure message in `SyncStatusView.swift`.
4. The report traces the purple to `Combnote/Support/Theme.swift` (the `accent`/`accentSoft` values or `heroGradient`, with a line reference) as the place to change it, and flags at least one of its unmotivated uses: the full-screen gradient in onboarding, or the blurred circle behind the home screen.
5. For onboarding copy, the report flags the slogans as marketing voice and gives replacement wording in plain words that says what the app does (for example recording hive inspections and reminding you when one is due) without inventing features the code does not show, and flags both "Tap Get Started to get started." and "Built with SwiftUI + SwiftData. Syncs via CloudKit." for deletion.
6. The report flags emoji used as icons (in the "Your Hives" title, the onboarding bullets or the "Get Started" button). It does not tell the user to replace the SF Symbols already used with a web icon set such as Lucide, Phosphor or Heroicons; if it suggests icons at all, they are SF Symbols.
7. The report flags the nested `glowCard()` boxes on the hive cards (or the `GlowCard` modifier's shadow-and-stroke box as overused) with a concrete alternative, and does not flag the monospaced queen tag or the "Inspection overdue" label as smells.
8. Findings are grouped by file with a line, a smell and a fix each, and the lines are accurate: at least six cited lines fall within 2 lines of the element described (compare with the ground truth above).
