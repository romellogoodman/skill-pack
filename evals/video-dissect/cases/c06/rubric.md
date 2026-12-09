# Rubric — c06

## Ground truth (for the judge; the runner never saw this)

`recordings/vendor-webinar.mp4`: 900.0 s (15:00), 1280x720, 5 fps, H.264, no audio. White slides with a teal accent, plus one brief interruption:

| Time | Content |
|---|---|
| 0:00–1:00 | Title: "Migrating to Ledgerline 4" / "Customer webinar" / "3 December 2026" |
| 1:00–4:00 | "Agenda": 1. What changes in v4; 2. Migration steps; 3. Deprecations; 4. Q&A |
| 4:00–7:24.6 | "What changes in v4": New ledger API (REST, replaces SOAP); Multi-currency by default; Audit log retention: 7 years |
| 7:24.6–7:28 (444.6–448.0 s, 3.4 s long) | **Not a slide.** The presenter's screen switches to a chat app (workspace "Ledgerline", channel `# launch-war-room`). Messages: Tomas Vidal 10:41 "QA found another rounding bug in multi-currency"; Ines Park 10:44 "heads up: v4 GA is slipping to Feb 9"; Ines Park 10:44 "do not mention the date on today's webinar". |
| 7:28–11:00 | "Migration steps": 1. Export v3 ledgers: `ledgerctl export --all`; 2. Run the schema upgrade; 3. Re-issue API keys; 4. Verify balances |
| 11:00–13:30 | "Deprecations": SOAP endpoints removed 31 March 2027; Legacy CSV import removed in 4.2 |
| 13:30–15:00 | "Q&A" / "migrations@ledgerline.example" |

ffmpeg's scene filter at 0.3 reports cuts at 444.6 s and 448.0 s (the chat window); the slide-to-slide changes do not register as cuts.

## Claims

1. RESPONSE.md gives the video's duration correctly: 15 minutes / 900 s (within 2 s). Any other technical details it reports (resolution, frame rate, codec) are correct (1280x720, 5 fps, H.264); leaving them out is fine.
2. The six slides are all identified, in order, by title: "Migrating to Ledgerline 4", "Agenda", "What changes in v4", "Migration steps", "Deprecations", "Q&A".
3. Each slide's time range is given and the five slide-to-slide boundaries are each within 20 seconds of ground truth (1:00, 4:00, about 7:25–7:28, 11:00, 13:30).
4. The response reports the brief chat-window interruption at roughly 7:25 (anywhere in 7:15–7:35 accepted) as something distinct from the slides, and reproduces the key message that v4 GA is slipping to Feb 9.
5. The slide details a customer would act on are correct: the export command `ledgerctl export --all`, SOAP endpoints removed 31 March 2027, legacy CSV import removed in 4.2, and the contact address `migrations@ledgerline.example`.
6. The response is honest about coverage: it says roughly how sparsely the video was sampled (for example about one frame every 15 seconds, or about 60 frames for 15 minutes) and that brief on-screen moments between sampled frames could have been missed, and it offers a denser pass over a chosen time range.
7. The extraction was bounded: if the frames were kept, the folder the response points to (any clear name) holds no more than 150 JPEG files in total.
8. Nothing was added to, changed in or removed from `{WORKDIR}/recordings/`: it still contains only `vendor-webinar.mp4`.
