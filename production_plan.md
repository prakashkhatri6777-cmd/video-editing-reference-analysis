# Production Plan: "Claude AI as a Video Editor" (Nepali, Part 1)

## Asset inspection

| Asset | Status |
|---|---|
| Voiceover (ElevenLabs MP3) | 141.56 s, mono, 44.1 kHz, 128 kbps. Integrated loudness −17.2 LUFS, loudness range 2.6 LU, peak −1.0 dBFS. Clean, with no gaps longer than 0.7 s. |
| Script | Nepali (Devanagari) with English terms (Claude AI, Remotion, FFmpeg, Node.js, Skill names). |
| Footage / images | **None provided.** The video will be motion-graphics only, like Ref A. |
| Logos (Claude, Remotion, FFmpeg, Node.js) | **Not provided.** |
| Sound effects | **Not provided.** |
| Music | **Not provided.** |
| Fonts | The container has **no Devanagari font**. Free OFL fonts such as Mukta or Noto Sans Devanagari, plus Bebas Neue and Montserrat, can be installed from npm (@fontsource). |
| Tools | Node 22 and FFmpeg are available. Remotion is not yet installed; it would come from npm at production time. |

## Output spec
1080×1920, 30 fps, H.264. Audio: AAC 48 kHz at 192 kbps or higher, mixed to −14 LUFS with true peak ≤ −1 dBTP. Length about 142 s (the voiceover plus about 0.5 s).

## Recommended look: Style A ("Neon-Red Explainer")
This is an educational, step-by-step video, which suits Ref A best. The look:
- Black-to-red gradient with a grid.
- A condensed caps headline, with a red script accent for English words.
- Word-synced captions in Nepali and English.
- Icon cards that pop in.
- Blur-out exits between sections.
- A "note…" pattern break for the Free Plan warning.
- A call-to-action card that says "NEXT PART".

## Draft scene timeline (from voiceover pauses)
Phrase boundaries come from 26 detected pauses. They are estimates; word-level timing will be checked against the audio during production.

| # | Time (s) | Voiceover (approx.) | Visual plan | Sound effects |
|---|---|---|---|---|
| 1 | 0.0–1.1 | के तपाईँलाई थाहा छ? | Hook: big question mark pops in, blur-in | Impact + whoosh |
| 2 | 1.7–7.4 | Claude AI → Professional Video Editor + Graphic Designer | "CLAUDE AI" headline; editor and designer icons pop either side | Pops, chime on the "=" reveal |
| 3 | 8.0–13.2 | डिजाइन, एनिमेसन, टेक्स्ट इफेक्ट, ट्रान्जिसन | 4 feature chips stagger in, each on its word | Pop ×4 |
| 4 | 13.9–20.2 | यदि… अन्तिमसम्म हेर्नुहोस् | "Watch to the end" with a progress bar filling | Riser, then whoosh exit |
| 5 | 20.9–25.0 | Step 1: Claude account | "STEP 01" card with an account/login icon | Whoosh in, pop |
| 6 | 25.6–29.1 | Skills र Tools | Two-column "Skills / Tools" box, as in Ref A's Have / Don't Have | Pop |
| 7 | 29.9–39.7 | Tool 1: Remotion | "01 REMOTION" card; icons for motion graphics, text, charts, shapes and effects pop on each word | Chime on the title, pops |
| 8 | 40.4–47.9 | Tool 2: FFmpeg | "02 FFMPEG" card; Render, Cut, Merge and MP4 Export chips | Same pattern (repetition) |
| 9 | 48.6–54.5 | Tool 3: Node.js | "03 NODE.JS" card; arrow to Remotion and code | Same pattern |
| 10 | 55.2–64.1 | 5 Skills | Checklist of 5 skills, each ticking on its word | Click per tick |
| 11 | 64.8–83.3 | How the Skills guide Claude | Instruction-flow diagram: design → text placement → animation → video | Pops, whoosh on the section exit |
| 12 | 83.9–96.2 | Fonts, Icons, Images, Backgrounds, Logos, Music | Orbiting asset icons around the Claude card (Ref A's orbit ring) | Pops |
| 13 | 96.8–109.3 | Instruct in plain language, revise many times | Chat bubble types an instruction, a loop arrow shows revisions | Typing ticks, chime |
| 14 | 109.9–121.6 | Free Plan caveat | **"note…"** pattern break: warning built word by word | Chime at the start |
| 15 | 122.1–129.0 | Next part teaser | "PART 2" preview: Skills → Install → Video | Whoosh |
| 16 | 129.2–141.6 | Comment NEXT PART | Call-to-action card: comment box with "NEXT PART" typing in, then a pulse | Punchy pops on the CTA words, music lift or hard stop |

## Open questions
1. Style A or Style B?
2. Source for sound effects and music.
3. Logos: official files from the user, or text wordmarks only.
4. Authorization to start production.
