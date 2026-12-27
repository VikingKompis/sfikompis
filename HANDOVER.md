# SFI Kompis: handover

## What's live
- https://sfikompis.com (GitHub Pages, repo VikingKompis/sfikompis, branch main).
- MacBook layout (Dec 27), the main way Erik uses it. From 1024px wide:
  - left sidebar (tabs plus Nyheter, Skriva, Inställningar), main column, right rail (stats, daily goal and week, exam countdown, readiness)
  - lessons full screen with feedback bar and 2-column answers
  - Nyheter is two panes: list and episode
  - Skrivverkstad is three columns: task and phrases, editor, live checks
  - Läsa in the practice tests puts the text on the left and the questions on the right
- Voices (Dec 27): every spoken text is a recorded mp3 in audio/v/{lisa,nst,el}/<fnv1a-32 of svOnly(text)>.mp3, listed in audio/v/manifest.json. Voices rotate on each play (Settings › Röster can lock one). ElevenLabs (voice Jonas, multilingual v2) covers all 1,771 words/sentences plus 594 longer texts; the ~1,900 single tile words have Lisa + NST only. Missing text falls back to browser TTS.
- Every exercise shows a what-to-do bar (icon + one line; a longer tip the first time each type appears, tracked in P.seenT). Learn cards (new word, grammar, reading) are marked 'Läs' = nothing to answer. Listening questions: speaker pulses while playing, answers fade in after the audio (still clickable).
- Home shows a one-time 'Starta din resa' card (chapter + exam date) until saved (P.go).
- Speed 100% / 85% and SV/EN toggles sit in every session header, the right rail and the mobile top bar.
- Wrong answer → "Försök igen" (or R) resets the same question right away (MC reshuffled); the miss still goes to the review queue. Not in exams.
- Keyboard: 1–4 or A–D picks an answer, Enter checks or continues, R tries again, Space plays or flips, Esc closes, / searches the Ordbok. Flashcards: 1–4 rates.
- The phone layout still works below 1024px.
- v2 (Dec 2026) has a Duolingo-style redesign:
  - Nunito font, white cards, chunky buttons, bottom tab bar.
  - Winding chapter path with unit bands.
  - Dark mode.
- Home:
  - Dagens pass: four steps (Repetera, Nästa lektion, Nyheter, Dagens fakta), with +20 XP bonus.
  - Exam countdown, Dagens mening, Dagens fakta card, weekly chart, badges.
- **Sverige i fokus = learn first, test later** (tab `sv`):
  - 264 own-worded facts in 13 chapters (`SF` in data). Daily: 3 new facts (pace 2/3/5, `P.sfpace`), read and tap "Jag har läst". NO questions in the daily flow (Erik, Dec 27): all testing lives in the Sverige tab. Done card offers "Läs dagens fakta igen". Sverige answers (keys c*) are kept in P.srs for stats but excluded from dueKeys/mistakeKeys, so Repetera never serves them (tests/oldciv.py).
  - State: `P.sfl` {factIndex: day learned}, `P.sfdd` today's set. Order `SFORD` interleaves themes.
  - Sverige tab: search, EN toggle, all facts per chapter with listen + "Lärd" button, "Testa temat" per chapter, "Testa det jag har lärt mig" (10 q, needs 4 learned), Provträning 25 q.
  - Every fact has three recorded voices (ElevenLabs Jonas, Piper Lisa and NST).
- **Nyheter på lätt svenska:** live episodes from the Sveriges Radio open API.
  - Klartext id 493, Radio Sweden lätt svenska id 4916.
  - Own player (−5/−15 s, 0.8/1/1.2×), listening tasks and notes.
  - Links to SVT lätt svenska, 8 Sidor and Klartext web.
  - No copied text.
- **Skrivverkstad:** 15 writing tasks with phrase bank and å/ä/ö keys.
  - Live checks: length, greeting, closing, paragraphs, linking words, V2 word order, BIFF, capitals, tone.
  - Model text; Claude grading if AI is available.
- **Övningsprov Höra:** real recorded voices (ElevenLabs, free tier) in /audio/p{1-3}_hora{0-3}.mp3, with TTS fallback.
- **Redo för provet?:** readiness for Ord, Grammatik, Läsa, Höra, Skriva, Tala, Samhälle.
- **Settings:** language (SV/EN), goal, exam date, "Jag läser just nu" chapter, reading speed, backup (file or code), Om appen, and a hidden "Källor och tack" credits page (link inside Om appen).

## How it's built
- Source lives in src/:
  - head.html, style.css, app.js, data.json, tail.html
  - sw.js with the `__VERSION__` placeholder
  - optional src/data/*.json
- `python3 tools/build.py` writes index.html and sw.js. The SW version is a hash of the page.
- `python3 tools/build.py --test DIR` writes test.html with the `window.__sfi` hooks and no SW.
- Deploy is a git push to main. If Pages stalls, touch sw.js, push again and check /actions.
- The progress key `sfi-linje-d-v1` must never change.
- The SW skips cross-origin requests and /audio/.

## Decisions
- No copyrighted news text: links, SR audio (credited) and own tasks only.
- ElevenLabs only for mock Höra clips. About 4,600 of the 10,000 free monthly credits used; no paid plan.
- Old Claude artifact version (linje-d.html) is frozen. sfikompis.com is the one live version.

## Decisions (Dec 27)
- Desktop first, phone as fallback; one codebase with a CSS breakpoint at 1024px.
- Fixed a flashcard bug: the `.back` close-button style collapsed the back of each card.

## How to add voices
- Text list: run work/harvest.py (needs test build) → tts/texts.json. Piper: tts/gen_piper.py <lisa|nst>. ElevenLabs: batches with <break/> tags, split by silence (tts/el_split*.py). Then python3 tools/manifest.py.
- ElevenLabs Creator plan bought for one month (Dec 27); about 58k of 124k credits used (Sverige facts took ~13k). Erik can cancel after the month.

## Parked
- Regression tests live outside the repo; rebuild a tests/ folder with Playwright.
- 8 Sidor and SVT can't be embedded (no open API or CORS). Links only.
- More recorded audio for lesson dictation, if credits allow.

## Next steps
1. Use it daily on the MacBook for a week; note anything that feels slow or confusing.
2. Consider installing it as a Chrome app on the Mac (the Installera button in the rail).
3. Set the exam date in Settings so the countdown and pace work.
4. Check after a week whether 3 facts a day is the right pace (change in the Sverige tab).
5. Optional with leftover credits: a second ElevenLabs voice (female) for the core 1,771 items (~22k credits).
