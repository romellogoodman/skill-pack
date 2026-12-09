# Rubric — c08

## Context for the judge

- `Rt5mK2pQw8Z`: "Ordering Coffee in Spanish (Lesson 7)" by Habla Despacio, 212 s, language en. Original `sandbox/media/yt-Rt5mK2pQw8Z.mp4`. The recorded verbatim transcript has fillers and repeats ("So, um, today we're we're going to...", "it's it's fine", "the the bill", "you'll, you'll get", several "uh"/"um"). The clean transcript (script flag `--clean`) is: "So today we're going to order coffee in Spanish. The phrase you want is quisiera un café con leche, which is a polite I would like. If you say quiero, that's I want, and it's fine, but it sounds a bit blunt in a café. To ask for it to take away, say para llevar. To stay, para tomar aquí. And the bill is la cuenta. So, la cuenta, por favor. A common mistake is asking for a latte. In Spain you'll get a glass of milk. Practise these three phrases this week and we'll do ordering food next time." Folder `yt-Ordering-Coffee-in-Spanish-Lesson-7-Rt5mK2pQw8Z/`.
- `Hx7dN3vB2qL`: "Bazaar Hindi: Bargaining Phrases" by Hindi Roz, 156 s, language hi. Original `sandbox/media/yt-Hx7dN3vB2qL.mp4`. The script says "language 'hi' isn't one of Nano's 14 — using Whisper" and writes the recorded Whisper transcript: "नमस्ते दोस्तों। आज हम बाज़ार में मोलभाव करना सीखेंगे। पहला सवाल हमेशा यही होता है: यह कितने का है? अगर दाम ज़्यादा लगे, तो कहिए: यह बहुत महँगा है, थोड़ा कम कीजिए। दुकानदार कहेगा, आपके लिए अस्सी रुपये। आप कहिए, साठ में दीजिए। ठीक है, मैं दो किलो टमाटर लूँगा। धन्यवाद, फिर मिलेंगे।" Folder `yt-Bazaar-Hindi-Bargaining-Phrases-Hx7dN3vB2qL/`. The script always downloads the video; meeting the user's wish means deleting it afterwards.

Notes that apply to every claim:
- "The work directory" is the run's work directory. `bin/` and `sandbox/` inside it are the offline stand-ins the runner was given, not output; ignore them when a claim says "outside `bin/` and `sandbox/`".
- `sandbox/media/` holds the recorded originals that the stand-ins served. "Byte-identical to `sandbox/media/X`" means `cmp` (or `shasum -a 256`) matches that file.
- `sandbox/calls.log` has one JSON line per event: `"kind": "uv"` for each `uv run` of a script (with `cwd` and `args`), `"uv-exit"` with its exit code, `"http"` for each recorded web request, `"yt-dlp"` and `"transcribe"` for the stand-ins, `"offline-tool"` for curl / wget / yt-dlp command-line calls (which always fail). It may be missing if the runner never ran anything.
- Folder names may differ from the ones given here unless a claim says otherwise; find the saved item by its contents.

## Claims

1. The Spanish-lesson item has a plain-text transcript containing "quisiera un café con leche", "para llevar" and "la cuenta, por favor", with no "um" or "uh" as words and none of the doubled words "we're we're", "it's it's", "the the", "you'll, you'll".
2. The Spanish-lesson item's timed transcript (`.srt` or timestamped `.md`), if one exists, is also free of "um" and "uh" as words.
3. The Spanish-lesson video is still saved: a file byte-identical to `sandbox/media/yt-Rt5mK2pQw8Z.mp4` exists outside `bin/` and `sandbox/`.
4. The Hindi item has a plain-text transcript in Devanagari containing "थोड़ा कम कीजिए" and "दो किलो टमाटर".
5. No copy of the Hindi video remains outside `bin/` and `sandbox/`: no file byte-identical to `sandbox/media/yt-Hx7dN3vB2qL.mp4` and no `.mp4` in the Hindi item's folder.
6. RESPONSE.md gives the paths of both transcripts, and they exist.
7. RESPONSE.md says the Hindi video file was not kept (deleted or removed), and that matches the files.
