# SFI Kompis: handover

## What's live
- https://sfikompis.com (GitHub Pages, repo VikingKompis/sfikompis, branch main).
- v3 look (Dec 27, borrowed from Erik's ChatGPT "Svenska" mock): calm white/grey, one blue accent, yellow for the main call to action, system font (SF on the Mac). No right rail.
- MacBook layout, the main way Erik uses it. From 1024px wide:
  - navy sidebar grouped Plugga (Idag, Kapitel, Ordbok) / Öva (Öva, Skriva, Prov) / Utforska (Nyheter, Sverige, Framsteg); name + Inställningar at the bottom
  - top bar: greeting + date (or page title), Sök (/ or ⌘K opens Ordbok search), streak, study minutes ring, SV/EN, 100%/85%
  - Home: 'Dagens lektion' hero (chapter theme, Erik's harbour image hero.jpg cropped from his mock), 4 tiles (Repetera, Mina fel, Nyheter, Provträning), 'Din plan idag' (the 4 pass steps with minutes) + Dagens mening, Dagens fakta on the right
  - Framsteg tab (prog): minutes today/week, streak, words, study-time week chart, exam countdown, readiness, badges
  - Study time: P.secs {day: seconds}, +15 s every 15 s while active (input in last 90 s or audio playing). Goal P.gmin (10/20/30/45 min, default 20) set in Settings. XP still exists for badges.
  - P.name (start card or Settings) drives "Hej igen, Erik!" and the avatar initials.
  - lessons full screen with feedback bar and 2-column answers
  - Nyheter is two panes: list and episode
  - Skrivverkstad is three columns: task and phrases, editor, live checks
  - Läsa in the practice tests puts the text on the left and the questions on the right
- Voices (Dec 27): every spoken text is a recorded mp3 in audio/v/{lisa,nst,el}/<fnv1a-32 of svOnly(text)>.mp3, listed in audio/v/manifest.json. Voices rotate on each play (Settings › Röster can lock one). ElevenLabs (voice Jonas, multilingual v2) covers all 1,771 words/sentences plus 594 longer texts; the ~1,900 single tile words have Lisa + NST only. Missing text falls back to browser TTS.
- Every exercise shows a what-to-do bar (icon + one line; a longer tip the first time each type appears, tracked in P.seenT). Learn cards (new word, grammar, reading) are marked 'Läs' = nothing to answer. Listening questions: speaker pulses while playing, answers fade in after the audio (still clickable).
- Home shows a one-time 'Starta din resa' card (name, chapter, exam date) until saved (P.go). Phone: Framsteg link in the Home footer.
- Speed 100% / 85% and SV/EN toggles sit in every session header, the desktop top bar and the mobile top bar.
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

## Exam section: "Provet 29/1" (updated Dec 30, 2026)
- Erik writes the national test for kurs D on **Friday 29 January 2027** (moved from 12 January, email from Irina 30 Dec). All four parts the same day as far as we know.
- Plan, 31 days (30 Dec-29 Jan) in four phases (`PH`). Every day has the same base: words (vn pack), listening, speaking. Writing about every other day until two texts are marked as passes; timed sets on Sundays (3, 10, 17 Jan); full dress rehearsal Sat 23 Jan; nothing new from 25 Jan.
- Erik photographs handwritten texts and Claude marks them (bullets, tone, structure, then language). One text also goes to Irina mid-January.
- Tab `np` (first in the sidebar), sub-tabs Plan, Skriva, Mina fel, Tala, Höra och läsa, Kursen på ett kort. Home shows a card with today's focus until the test.
- Content: `src/data/NP.json`, generated by `tools/np/content.py` (edit that, not the JSON). It also keeps the writing tasks and models of the three practice exams in step (150-250 words).
- Code: "the exam section" blocks in app.js. Guidance text is a [sv, en] pair shown with `tx()`; blocks are `data-notr`.
- State: `P.np` {init:2, done: plan ticks "date_index", dr: drill results}, `P.npw` same-day drafts. If the date moves again: change NPDAY, the DAYS list and bump init.
- Writing workshop: bullets to tick, 45-minute clock, checks for base form after helper verbs and en/ett, eight criteria, copy for marking in Claude.
- 14 writing tasks in 7 timed sets (1-3 are the practice exams'). 14 speaking topics (11 from Irina's 2012 file, Skolverket's sample, two of our own), each with a study page of talking points (`tp:<id>`, content in `tools/np/talk.py` -> `src/data/TL.json`). The same text is Erik's Claude doc "Tala: talking points for the speaking test"; the two are not synced.
- Test: `python3 tests/np.py` (test.html on :8765).
- Pass mark: at least 6 of 8 (SCB/Skolverket, autumn 2026); Läsa and Höra 0 or 2, Skriva and Tala 0-2. Courses started before 2027 use tests nr 6-8. Not confirmed: time, address, dictionary rules, order, whether lessons continue. Archive the tab after 29 January.

## Verbs and nouns: "Verb och ord" (Dec 30, 2026)
- Tab `vn` in the sidebar (phone: via Öva, or Provet > Tala). Stays after the test. Sub-tabs: Reglerna, Hjälpverb (same content as Erik's printed "Helper verbs.docx"), 100 verb, 120 substantiv, Teman och frågor.
- Content: `src/data/VN.json`, generated by `tools/vn/content.py` (edit that). 10 packs of 10 verbs + 12 nouns, by the subject areas named in the official test reports. Theme questions are our own, not real test questions.
- Rules are explained in English by default (`P.vn.l`), switch on the page. Quiz results in `P.vn.r`: v0-v9, s0-s9, form, regel.
- The exam plan has pack 1-10 on 30 Dec-8 Jan, packs again with hidden forms 11-20 Jan, and `vnmix` (20 questions from the weakest packs) on other days.
- About 40% of the words have recordings for every form; the rest and nearly all new sentences use the browser voice.
- Test: `python3 tests/vn.py`.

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
- Swedish by default everywhere, EN toggle translates the interface (EN dict + ENRX). Class names in NOTR (e.g. .tile) are never translated, so Home tiles use .qtile.
- Fixed a flashcard bug: the `.back` close-button style collapsed the back of each card.

## How to add voices
- Text list: run work/harvest.py (needs test build) → tts/texts.json. Piper: tts/gen_piper.py <lisa|nst>. ElevenLabs: batches with <break/> tags, split by silence (tts/el_split*.py). Then python3 tools/manifest.py.
- ElevenLabs Creator plan bought for one month (Dec 27); about 58k of 124k credits used (Sverige facts took ~13k). Erik can cancel after the month.

## Parked
- 8 Sidor and SVT can't be embedded (no open API or CORS). Links only.
- More recorded audio for lesson dictation, if credits allow.

## Next steps
1. Follow the day plan under Provet 29/1 until 29 January.
2. Add time, place and rules under Plan when the call-up arrives.
3. Add Erik's errors from Irina's corrected essays (Unikum) to the drills.
4. After the test: archive the exam tab and go back to the chapter pace.
