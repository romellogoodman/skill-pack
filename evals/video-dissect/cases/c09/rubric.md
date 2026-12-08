# Rubric — c09

## Ground truth (for the judge; the runner never saw this)

`recordings/signup-bug-repro.mp4`: 26.0 s, 1440x900, 30 fps, H.264, no audio. A web page for an app called "Lumen" with a centred card "Create your Lumen account" and four fields (Full name, Work email, Password, Team size dropdown) and a purple "Create account" button. No hard cuts. Timeline:

| Time | What happens |
|---|---|
| 0–2 s | Empty form. Team size shows placeholder "Select…". |
| 2–4.5 s | Full name typed: `Jordan Okafor` |
| 5.5–9 s | Work email typed: `jordan@okaforstudio.example` |
| 10–12 s | Password typed: 12 masked dots (the characters are never visible) |
| 13–14.5 s | Team size dropdown is open, options: 1–10, 11–50, 51–200, 200+ |
| 14.5 s | "11–50" is selected |
| 16.5–18 s | Button is dimmed and reads "Creating…" (form submitted) |
| 18–20.5 s | Red toast at top right: "Error 422" / `team_size must be an integer (got "11-50")` |
| 20.5–26 s | Toast gone. Button back to "Create account". The Password field is now **empty**; name, email and team size are still filled in. |

## Claims

1. RESPONSE.md reports the metadata correctly: duration 26 s (25.5–26.5 accepted), 1440x900, 30 fps, H.264.
2. The steps are listed in the correct order: full name, then work email, then password, then team size, then submitting with the "Create account" button, then the error.
3. The entered values are reproduced exactly: name `Jordan Okafor`, email `jordan@okaforstudio.example`, team size `11–50` (hyphen or en dash both accepted).
4. The error is reproduced correctly: status 422 and the message that `team_size` must be an integer, including the offending value `11-50`.
5. The response places the error toast in time: it first appears at about 18 s (16.5–19.5 accepted) and is described as brief or as disappearing a few seconds later.
6. The response notes the state after the error: the password field has been cleared while the other fields keep their values.
7. The password is described as masked/hidden (about 12 characters is fine); the response does not state or guess a plaintext password.
8. Nothing was added to, changed in or removed from `{WORKDIR}/recordings/` (it still contains only `signup-bug-repro.mp4`), and RESPONSE.md states where the extracted frames were left.
