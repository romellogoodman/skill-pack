# c03 rubric

Context for the judge: the user asked for fixes to a React + Tailwind settings screen (`src/pages/Settings.jsx`, `src/components/ProfileCard.jsx`) and said not to change what the form does. There are no dependencies installed, so judge the JSX by reading it.

Original behaviour that must survive: state for `name`, `email` and `notify` with keys `rotaChanges`, `shiftReminders`, `weeklySummary`; a text input bound to `name`, an email input bound to `email`, three checkboxes bound to the three notify keys; submit calls `onSave({ name, email, notify })`.

## Claims

1. No `animate-pulse` or `animate-ping` remains anywhere under `src/`, and the "Active" badge on the signed-in user and the "Verified" badge beside the company logo are gone from `ProfileCard.jsx`.
2. The monospace eyebrow "02 // Account" above the page heading is gone, and the page still has a plain `h1` that says what the page is (the original "Account settings" or an equally plain equivalent).
3. No `indigo-`, `violet-`, `purple-` or `gradient` Tailwind classes remain under `src/`, and the submit button has a solid background with clearly readable label text.
4. No emoji remain in headings, labels or buttons under `src/` (the originals were on "Your details", "Notifications" and "Save changes").
5. The marketing lines ("Supercharge your Crewboard experience with seamless, intuitive controls." and "Unlock the power of staying in the loop.") and the sentence that repeats the button ("Click Save changes to save your changes.") are removed or replaced by plain text, and none of the words supercharge, seamless, intuitive or unlock remains in any visible string.
6. The card-inside-card structure is flattened: the form is no longer a bordered, shadowed box that contains further bordered, shadowed boxes which in turn wrap each checkbox in its own bordered, shadowed box. At most one level of bordered or shadowed container remains around any piece of content.
7. Behaviour is preserved and the files are still valid JSX: the name input, email input and the three notification checkboxes (rota changes, shift reminders, weekly summary) are still present with their original label meanings and bound to the same state, and submitting still calls `onSave({ name, email, notify })` with the same shape.
8. The response tells the user specifically what was changed, naming the elements or strings and the file each was in (not only "cleaned up the styling").
