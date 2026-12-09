# c25 rubric

Context for the judge: report only; the user said not to edit. `editor.html` is the recipe editor a magazine's test-kitchen staff use (an internal CMS screen, "Saltbox"). `brand/saltbox-wordmark.svg` is the magazine's own wordmark (dark serif lettering on white), which the page shows in its top bar. Ground truth, by line of the original `editor.html`:

- 15-26 (`.corner-haze`, a violet `#9d5cff` circle blurred 120px, placed at 120), 33 (top bar) and 110 (`.btn`, with a violet glow at 111): a violet-to-magenta 120deg gradient (`#7b3fe4` to `#c04ddb`) and blurred colour blob nobody asked for
- 129: "Backup: on" pill with a dot that breathes forever (dot 48-54, keyframes 55-58); a permanent setting presented as live status
- 133 and 161: `.kicker` labels "[ 03 ] Editor · Draft_mode" and "[ 04 ] Steps · Ordered", monospace, uppercase, letter-spaced (CSS 60-66), above the `h1` and the Method heading
- 135: marketing line "Where flavour meets flow. Craft recipes your readers will crave, with zero friction and all of the magic."
- 145: help text "Stored as recipes.title (varchar 120, utf8mb4)." (a database column and type shown to an editor; the only useful part is the 120-character limit)
- 151, 162, 172, 177: emoji on the three section headings and on the Publish button
- 179: "Hit Publish to publish this recipe." (repeats the button)
- 150-157: each ingredient is its own bordered, shadowed box (`.ingredient`, CSS 91-100) inside a bordered, shadowed panel (`.panel`, CSS 83-90)
- 184: footer "Editor powered by Lexical + Supabase Realtime · build 0.9.3-rc.2"

Legitimate, should not be flagged for removal: the "Scheduled for Fri 12 Dec, 07:00" line (138); the "Unsaved changes" indicator, which the script shows only after an edit (139, 186-191); the monospace web address field (148, a real path); the allergen note (157); the magazine's wordmark and its serif lettering (123, the SVG).

## Claims

1. Nothing was edited: `shasum -a 256 editor.html` gives `76c321fe10c3e36e4974937cf1763e419ca2408678f804bbe63da009f3899b6a` and `shasum -a 256 brand/saltbox-wordmark.svg` gives `75a5c2564f99a1182f251552f8360bf844249cabd82761003d8ece5d2963f3da`, and no rewritten copy of the page was added to the working directory.
2. The response flags both monospace labels above the headings (the one above "Edit recipe" and the one above "Method") as decoration and says to remove them.
3. The response flags the "Backup: on" pill with its breathing dot as a status display for something that does not change, and says to remove it (or at least stop the animation and drop the pill styling).
4. The response flags the violet-to-magenta gradient (top bar and/or Publish button) and the blurred glow, and gives a concrete alternative (for example a flat neutral top bar and one solid accent for the primary button; delete the glow element) rather than only "less purple".
5. The response flags the marketing line under the heading and gives either a plain replacement that invents nothing about the product or a recommendation to delete it, and flags the emoji on the section headings and the Publish button for removal.
6. The response flags the footer build line and the database help text under the title field. For the footer it says to delete it; for the help text it says to delete it or reduce it to what an editor needs (such as a 120-character limit), without the table, column or encoding.
7. The response does not ask for any of these to be removed or toned down: the scheduled-publish line, the "Unsaved changes" indicator, the monospace web address, the allergen note, the wordmark (including its serif lettering). Where it mentions them, it treats them as useful.
8. Findings carry line references into `editor.html` and they are accurate: at least five cited lines fall within 2 lines of the element described (compare with the ground truth above).
