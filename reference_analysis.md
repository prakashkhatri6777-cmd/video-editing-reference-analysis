# Reference Video Analysis & Editing Blueprint

## How this analysis was done (and its limits)

This environment has no audio playback or speech-to-text. Every finding comes from measurements and images:

- **ffprobe:** file specs.
- **Scene-change detection:** hard and soft cuts.
- **Contact sheets:** frames every 0.25–0.5 s, plus frame-by-frame strips of each transition.
- **Audio:** full and zoomed spectrograms, waveforms, EBU R128 loudness, silence detection, and band-split onset detection. High band (>5 kHz) shows pops, whooshes and chimes. Low band (<150 Hz) shows impacts and booms.

Labels used below:

- **[C] Confirmed:** directly visible in frames or unambiguous in the measurements.
- **[E] Estimated:** inferred from the spectral shape and its sync with a visual event. I cannot hear the exact timbre, so the SFX names are best matches to the spectral shape.
- **VO wording:** inferred from on-screen captions, which appear to transcribe the voiceover word by word.

---

## File specs [C]

| | Ref A: "Target Audience vs Target Customer" | Ref B: "People Don't Buy From Strangers" (agency ad) |
|---|---|---|
| Duration | 38.76 s | 17.90 s |
| Resolution | 720×1080 (2:3 vertical) | 720×1280 (9:16 vertical) |
| Frame rate | 30 fps | 30 fps |
| Video | H.264 ~386 kbps | H.264 ~690 kbps |
| Audio | AAC 44.1 kHz stereo 64 kbps | AAC 44.1 kHz stereo 64 kbps |
| Integrated loudness | **−14.3 LUFS** | **−14.2 LUFS** |
| Loudness range | **1.9 LU** (very compressed, flat) | **9.2 LU** (VO section, then louder music outro) |
| Audio ending | Silence from 38.38 s (hard stop) | Music runs to the end with a visual fade-out |

Both are mixed to about −14 LUFS, the usual target for social platforms.

---

# REFERENCE A: Explainer / Educational Motion Graphic (38.8 s)

## A1. Editing style
- **Identity [C]:** a flat-vector **motion-graphics explainer** in a dark-to-red gradient world. It is built almost entirely from animated icons, boxes and kinetic text. The only live-action element is a short black-and-white film clip in the hook.
- **Pacing [C]:** fast by information, not by cuts. Hard cuts are rare (about 6 big scene changes in 38 s). Attention comes from **constant micro-animation**: a new word, icon or box arrives every **0.3–0.6 s**.
- **Retention devices [C]:**
  - A one-word caption changes about every 0.5 s (always moving).
  - Icons pop in one by one, in sync with the words that name them ("Time… Energy… Interest").
  - A "Have / Don't Have" comparison frame is reused, so the second half reads instantly.
  - A pattern break ("note…") before the takeaway.
  - A CTA at the end.
- **Scene connection [C]:** scenes exit with a **blur plus downward drift and fade** (the boxes go soft and slide down) and the next title fades or writes in. This works like a "soft dissolve through black" with motion.

## A2. Sound design [E unless noted]
- **Voiceover [C]:** present through the whole video, with fast, clear, energetic delivery. It sits on top of the mix and is heavily compressed (LRA 1.9 LU).
- **Music [C/E]:** a steady low-mid bed under the VO, constant across the video (1-second RMS stays within about ±3 dB). It has no build or drop; it is a neutral, corporate or lo-fi pulse ducked well under the voice.
- **Intro whoosh/riser [E]:** broadband noise from 0 to 0.4 s, up to 20 kHz, as the clip blurs in and the title letters fly in.
- **Pops/clicks on each element [E]:** dense high-band transients (about 2 per second) line up with icon and box pop-ins and caption changes. These are soft UI pops/clicks layered under the VO.
- **Chime/sparkle [E, strong evidence]:** a tonal comb at 7–8.5 kHz with a sharp attack:
  - 9.55–9.9 s: the heart icon and speech bubbles appear.
  - About 18.0 s: the scene change to "Target Customer".
  - About 29.4 s: the "note…" pattern break.

  It is used as an "idea/reveal" accent at section changes.
- **Whoosh transition [E, strong evidence]:** a broadband noise sweep from 11.5 to 11.9 s, just before the cut into the Have / Don't Have box layout at about 12 s. The whoosh **leads the visual by about 100 ms**.
- **Small ping cluster [E]:** short tonal lines (2.5–8 kHz) at about 7.4–7.8 s, where "Who is a…" writes in, like a pen or sparkle accent.
- **Outro hits [E]:** strong full-band onsets at 35.8, 36.5 and 37.96 s, on the CTA words ("CHECK OUT… FOLLOW… MORE MARKETING TIPS"). These are punchy pops or soft hits on each CTA word.
- **Ending [C]:** the audio cuts to silence at 38.38 s. The video holds about 0.4 s of silence.
- **Mix balance [E]:** VO is dominant. Music sits roughly 18–22 dB below the VO and SFX roughly 6–12 dB below it, short and never masking speech.

## A3. Visual effects and motion graphics [C]
- **Blur-to-sharp reveal / rack focus** on the opening clip (0.0–0.5 s).
- **Kinetic title:** "TARGET" letters fly in separately, with a target-and-dart icon popping onto the "T". "AUDIENCE / CUSTOMER" types in below in red.
- **Background:** a red radial glow-circle behind the B&W subject, a subtle perspective **grid** over a black-to-crimson vertical gradient, and a constant small blue logo/watermark at the bottom right.
- **Icon animation:** a lightbulb-head businessman, then **orbiting icons on a dashed circle** that rotates in (4.6–7.0 s). Person icons pop up with overshoot (scale bounce).
- **Box UI:** rounded rectangles with a thin border and a header line ("Have:", "Don't Have:"). They scale or fade in, then the icons inside pop one at a time with labels.
- **Scene exits:** **Gaussian blur + downward slide + fade** (about 0.4 s), seen at 17.9–18.4 s and 29.0–29.4 s.
- No camera shake, no speed ramps, and no live tracking or masking beyond the cut-out subject.

## A4. Typography [C]
| Role | Style | Color | Position |
|---|---|---|---|
| Headline | Condensed heavy grotesque in all caps (Bebas / Anton-like), sometimes slightly distressed | White (#FFF) | Top third, centered |
| Kicker / script accent | Handwritten brush script ("The difference between a", "Who is a", "note…") | Red (#E03A4E-ish) | Just above the headline, slightly rotated |
| Secondary headline | Condensed caps | Red | Under the main title |
| Running caption | **One word at a time**, extra-bold wide sans in all caps (Montserrat Black-like), small | White | Lower third (~85% height), centered |
| Box labels | Small regular sans ("Have:", "Time", "Energy") | White / light grey | Inside the boxes |
| Note body | Bold caps sans, quoted, built **word by word** across several lines | White, with red quote marks | Center |

- **Caption behavior:** each spoken word replaces the last one (no phrase accumulation), with a quick fade or pop. In the "note" section, words **add up** to build the full sentence.
- **Highlighting:** done by color (red script and red sub-title) and size contrast, not by background boxes.

## A5. Transitions [C]
1. **Blur-in** (opening).
2. **Hard cut** from the title card to the lightbulb icon (3.23 s), on a word beat.
3. **Fade/write-on** for "Who is a" (7.4–7.8 s), over an empty frame.
4. **Soft cut + whoosh** into the box layout (about 12 s).
5. **Blur-down-and-fade exit** before each new section (18 s, 29 s), paired with a chime.
6. **Text-only beats** (the "OTHER", "A", "CHECK OUT" words alone on an empty background) bridge sections.

## A6. Color grade [C]
- A fixed palette: **black (#000–#120A0C), crimson red (#C8283F → #E0405A gradient), white**, plus one blue logo accent.
- High contrast, with deep shadows at the top fading to a saturated red at the bottom.
- The live-action subject is **fully desaturated (B&W)** so it sits on the red graphics.
- The look is fully consistent across all scenes.

## A7. Scene-by-scene timeline (Ref A)
| Time | Visual | Technique / animation | Text | SFX [E] | Music | Transition out |
|---|---|---|---|---|---|---|
| 0.0–0.5 | B&W suited man (film clip) on a red glow-circle | Blur-to-sharp | "The d…" script writes on | Whoosh/riser | Bed starts | Continuous |
| 0.5–3.2 | Same clip, man gesturing | Letters of "TARGET" fly in; target icon pops; "AUDIENCE / CUSTOMER" types in | Script kicker + headline | Pops per element | Bed | **Hard cut** at 3.23 |
| 3.2–4.5 | Lightbulb-head businessman icon, large then settles small | Scale pop / zoom-out | One-word captions: "TO… UNDERSTAND… TAILOR" | Pop | Bed | Continuous |
| 4.5–7.0 | Same icon, dashed orbit ring with marketing icons rotating in | Rotation + stagger | "YOUR MARKETING BOOST CONVERSIONS EFFECTIVELY" | Pops | Bed | Fade to empty grid |
| 7.2–8.0 | Empty grid, "Who is a" script writes on | Write-on | Script | Ping/sparkle | Bed | Continuous |
| 8.0–11.5 | "TARGET AUDIENCE" headline; person icon pops; heart + speech bubbles | Overshoot pop | "IT'S SOMEONE… INTERESTED IN… TOPIC… DISCUSSING" | **Chime at ~9.6** | Bed | **Whoosh** at 11.5 |
| 12.0–17.9 | "TARGET AUDIENCE" + Have box (Time, Energy, Interest) + Don't Have box (Money, Trust, Commitment) | Boxes fade/scale in; icons pop one by one | Box labels | Pop per icon | Bed | **Blur + slide-down exit** |
| 18.0–19.5 | Near-empty frame | Word-only bridge | "OTHER… A… TARGET" | Chime | Bed | Pop-in |
| 19.5–22.3 | "TARGET CUSTOMER", person icon, lightbulb over head | Pop, icon add | "CUSTOMER WHO… A… RIGHT NOW" | Pops | Bed | Box layout |
| 22.3–29.0 | Have (Money, Urgency, Problem) / Don't Have (Time, Fears, Sn…) | Same box system (repetition) | Labels | Pops | Bed | **Blur + slide-down exit** |
| 29.4–35.0 | "note…" script + quoted sentence building word by word | Word accumulation | "ALL TARGET CUSTOMERS ARE PART OF THE TARGET AUDIENCE, BUT NOT ALL OF THE TARGET AUDIENCE ARE TARGET CUSTOMERS" | Chime at the start, then light pops | Bed | Clear to empty |
| 35.3–38.4 | Empty gradient | One-word CTA | "CHECK OUT… FOLLOW… MORE MARKETING TIPS" | Strong pops/hits per word | Bed, then **hard stop** | End: 0.4 s of silence |

---

# REFERENCE B: Premium "Dark Editorial" Brand Ad (17.9 s)

## B1. Editing style [C]
- **Identity:** a cinematic **editorial-poster look**. 3D-rendered surreal objects (porcelain mask, dissolving face, chess king, eyeballs) sit on a soft grey studio backdrop with sweeping arcs. Large serif and condensed type is **layered behind and in front of** the subject, like a magazine cover. It ends on a brand CTA card.
- **Pacing:** **one visual metaphor per phrase**, with a scene change every **1.3–2.5 s** (cuts at about 1.1, 2.2, 3.3, 4.65, 8.7, 9.7, 10.7 and 12.9 s). The VO section is about 12.9 s; then a 5 s music-only CTA.
- **Retention:** every phrase gets a new striking object. Text interacts with the object: the face is "in" the word, and the chess king sits **inside the "t" of Strategy**. Particle and shatter effects give constant motion even on holds.

## B2. Sound design
- **Voiceover [C]:** 0.1 to about 12.6 s. The speech formants are clear, and the delivery is measured, confident and promotional. There is **no VO** in the CTA card.
- **Opening impact [C/E]:** a strong low-frequency hit at 0.16 s (+24 dB onset at <150 Hz), a sub boom/thud on the first frame and the first word "PEOPLE".
- **Click/glitch accent [E]:** a broadband spike at about 2.35 s, on the cut to the mask-hand scene ("HEY U").
- **Music [C]:** a quiet bed under the VO. At **12.9 s the music jumps about +13 dB** (from −20 to −7 dBFS RMS) as the logo card hits. This is the **"drop" into a music-only outro**, with a second low-end hit at 12.9 s.
- **Rhythmic high hats [C]:** regular high-band transients every **about 0.18 s** from 12 s onward. This is a trap/hip-hop style hi-hat pattern, roughly 80–85 BPM double-time. It may also run under the VO but is masked there.
- **Text-reveal SFX [E]:** high-band clusters around 1.8–2.1 s ("STRANGERS"), 3.4–3.7 s ("from Faces"), 4.7 s and about 12.0 s ("Through Content" frame). These are likely swooshes or shimmers on the text and shatter reveals; the glass-shatter visual at 4.3 s probably carries a crack/shard SFX.
- **Logo spin-in [E]:** the motion-blurred logo at 13.0 s lands on the music hit, so it is sync-driven.
- **Mix:** VO-dominant during speech, with music about 15–20 dB below. In the outro, music is brought up to full level.

## B3. Visual effects and motion graphics [C]
- **Pixel/particle disintegration** on the mask and face (0–1 s, 5–8.5 s).
- **Push / slide transitions** where one scene pushes the next off-frame (about 1.0–1.25 s: the "PEOPLE DON'T BUY" frame slides left while the "From STRANGERS" scene enters).
- **Red brush "X"** stamped over the businessman's face (1.25 s).
- **Letter-by-letter reveals** ("HEY U" fills to "THEY BUY", with letters appearing out of order), and scale-up/fade-in of serif words.
- **Glass shatter / crack overlay** on the mask face (4.2–4.5 s).
- A **slow push-in** on the 3D head (5–8.5 s) with text rising from the bottom.
- **Depth layering:** text behind and in front of the 3D object (the chess king inside "Strategy").
- **Out-of-focus foreground objects** (the eyeballs at 9.7–10.6 s) for depth and parallax, plus a vignette.
- A **rounded-rect frame that expands** (10.75 s), then **three phone-video thumbnails slide in** inside it: a portfolio / proof montage.
- A **motion-blurred spin-in logo** (13.0 s). The CTA lines appear with **horizontal motion-blur streaks** ("LET'S TALK TODAY", the phone number, the URL), and icons pop in.
- **Fade to black** in the last 0.3 s.

## B4. Typography [C]
| Role | Style | Color | Position |
|---|---|---|---|
| Hero words | Very large **condensed heavy grotesque** caps ("PEOPLE DON'T BUY", "STRANGERS") | Muted burgundy / mauve (#7A3A4E–#8E4A5E) | Fills the frame behind the subject |
| Editorial words | **High-contrast serif** in title case ("Recognizable Identities", "Strategy", "Content"), some condensed | Burgundy | Upper or lower third, interacting with the object |
| Small connectors | Small bold sans or serif ("from", "they", "into", "Through") | Burgundy / dark grey | Stacked above the hero word |
| CTA card | Condensed bold caps ("LET'S TALK TODAY") + regular sans (phone, URL) | White on black | Centered stack |

- **Pattern:** a small connector word, then a large hero word ("from → Faces", "they → recognize", "into → Recognizable Identities", "Through → Strategy / Vision / Content").
- Type size **changes every phrase**, for an editorial rhythm.

## B5. Transitions [C]
1. **Slide/push** (1.0–1.25 s).
2. **Hard cut + click** (2.2 s).
3. **Element morph / zoom-through** (3.3 s: the mask moves to the centre and shrinks).
4. **Shatter reveal** (4.3 s).
5. **Cross/push to the 3D head** (4.65 s).
6. **Hard cuts** on the phrase "Through…" (8.7, 9.7 s).
7. **Shape-expand** (10.75 s: a rounded rectangle grows to hold content).
8. **Cut to black + logo spin with motion blur** on the music drop (12.9–13.0 s).
9. **Fade out** (17.6–17.9 s).

## B6. Color grade [C]
- A monochrome **grey studio** (#B0B0B0 centre glow to #555 vignette) with one accent hue, **muted burgundy / dusty rose**, on all 3D objects and type.
- Medium contrast, low saturation, soft diffuse lighting.
- The CTA card switches to **pure black and white**.
- Very consistent: every object is re-tinted to the same burgundy.

## B7. Scene-by-scene timeline (Ref B)
| Time | Visual | Technique | Text | SFX [E] | Music | Transition out |
|---|---|---|---|---|---|---|
| 0.0–1.0 | Disintegrating porcelain face inside huge type | Particle dispersion, subtle push | "PEOPLE DON'T BUY" | **Sub impact at 0.16** | Bed under VO | **Push left** |
| 1.1–2.2 | Suited man with red X over his face | X stamp, text slide-up | "From STRANGERS" | Whoosh/hits at 1.8–2.0 | Bed | **Hard cut + click (2.35)** |
| 2.2–3.3 | Hand lifting a mask | Letter-by-letter fill | "HEY U → THEY BUY" | Pops | Bed | Morph/zoom |
| 3.3–4.65 | Mask centred, then glass-shatter reveal of a face | Scale, shatter overlay | "from Faces / they recognize" | Shimmer/shatter at 3.4–3.7 and 4.3 | Bed | Push |
| 4.65–8.7 | Profile 3D head dissolving into cubes | Slow push-in, text rise | "Coding Clave Media Turns Brands into Recognizable Identities" | Light | Bed | Hard cut |
| 8.7–9.7 | Chess king inside "Strategy" | Scale-in | "Through Strategy" | Pop | Bed | Hard cut |
| 9.7–10.7 | Eyeball centred, blurred eyeballs in the foreground | Depth-of-field parallax | "Through Vision" (boxed) | Pop | Bed | Shape-expand |
| 10.75–12.9 | Rounded frame with 3 phone videos | Expand + slide-in | "Through Content" | Swoosh at ~12.0 | Bed starts lifting | **Cut to black** |
| 12.9–17.6 | Logo spin-in, CTA stack (call, phone, web) | Motion-blur streak reveals, icon pops | "LET'S TALK TODAY", phone number, URL | Hit + whooshes | **Music up ~13 dB, hi-hats** | Fade to black |

---

# PHASE 2: REUSABLE EDITING BLUEPRINT

The two references share a **"short-form vertical explainer"** DNA, with two visual skins:

- **Skin A, "Neon-Red Explainer":** flat icons, grid, red gradient. Best for educational or tips content.
- **Skin B, "Dark Editorial Premium":** 3D metaphors, serif and condensed type, grey and burgundy. Best for brand, authority or promotional content.

Choose one skin per video. Do not mix them.

## 1. Overall style guide
- Vertical format: 9:16 at 1080×1920 (Ref A was 2:3; I recommend 9:16 for delivery) at **30 fps**.
- **One idea = one visual.** Every phrase in the VO gets either a new object or a new on-screen word.
- **Limited palette:** one accent color only, plus black, white or grey.
- Graphics-led storytelling. Live footage, if any, is **desaturated** and composited onto the graphic world.
- Structure: **Hook (0–3 s) → Definition / argument blocks → Pattern-break "note" or proof → CTA card.**

## 2. Sound effects guide
| SFX | Use for | Level vs VO | Timing |
|---|---|---|---|
| Sub impact / boom | Frame 1 of the video, and the drop into the CTA | −6 to −8 dB | On the frame |
| Whoosh / swoosh | Scene changes, push or slide transitions, blur exits | −10 to −14 dB | Peak **50–120 ms before** the cut |
| Soft UI pop / click | Each icon, box or word that pops in | −14 to −18 dB | On the frame where the element appears |
| Chime / sparkle | "Idea" moments, section starts, the "note…" pattern break | −12 dB | On the reveal |
| Glass crack / shatter | Shatter reveals only (Skin B) | −10 dB | On the shatter frame |
| Pen scribble / ping | Handwritten script write-ons (Skin A) | −16 dB | During the write-on |
| Riser (short, ≤0.5 s) | Opening blur-in | −12 dB | Ending on the first clear frame |

**Rule:** an SFX must have a visible cause. Do not add an SFX where nothing appears, and do not put a pop under every spoken word; use them only on new **elements**.

## 3. Music and audio mixing guide
- **VO:** the loudest element; compressed (LRA ≈ 2 LU); peaks around −3 dBTP; target dialogue at about −16 LUFS short-term.
- **Music:** steady, modern and unobtrusive (corporate-lo-fi for A, dark trap or hip-hop with hi-hats for B). Duck it **18–22 dB under the VO**.
- **Outro (Skin B pattern):** when the VO ends, bring the music up 10–13 dB on a hit for a music-only CTA lasting about 4–5 s.
- **Master:** **−14 LUFS integrated**, true peak ≤ −1 dBTP, 48 kHz (44.1 kHz acceptable), AAC at 192 kbps or higher (both references used 64 kbps, which is low quality).
- **Ending:** a clean stop at the last word (A), or a music fade over 0.3–0.5 s matched to the visual fade (B).

## 4. Transition guide
| Transition | When |
|---|---|
| Hard cut on a word beat | Default between phrases |
| Blur + downward slide + fade (~0.4 s) | Closing a content block (Skin A) |
| Push / slide | Hook → next statement (Skin B) |
| Shape-expand container | Introducing proof, a montage or a list |
| Shatter / morph | Reveal or "transformation" phrases (Skin B) |
| Cut to black + logo spin with motion blur | Into the CTA, on the music drop |
| Fade to black | Final 0.3 s |

Every transition gets a whoosh or impact; hard cuts inside a section get nothing or a light pop.

## 5. Motion graphics guide
- Pop-in: scale 0 → 110% → 100% with overshoot, 6–8 frames, ease-out.
- Stagger the icons in a row by 6–10 frames, each synced to the word that names it.
- Use a slow push-in (100 → 106% over 3–4 s) on held hero visuals.
- Add constant ambient motion on holds: particles, an orbiting ring, or parallax foreground blur.
- Text exits by blur + fade, or is replaced (no long exit animations).
- Keep a persistent watermark or logo bug in the bottom-right corner (Skin A).

## 6. Typography guide
- **Headline:** condensed heavy sans in all caps (Bebas Neue / Anton / Oswald Bold).
- **Accent:** brush script for Skin A (Allura / Mrs Saint Delafield style), high-contrast serif for Skin B (Playfair Display / DM Serif).
- **Captions (Skin A):** one word at a time, extra-bold sans in all caps (Montserrat Black), at about 82–86% of frame height, white, about 4% of frame height.
- **Skin B pattern:** a small connector word over a huge hero word, with size changing every phrase.
- At most 2 font families plus 1 accent font per video.
- Leave safe margins: keep text out of the top 8% and bottom 12% (platform UI).

## 7. Color grading guide
- Skin A: background gradient #0A0A0A → #B8283F; accent #E0405A; text #FFFFFF; footage desaturated 100%, contrast +15.
- Skin B: background #C4C4C4 centre → #4A4A4A vignette; accent #7E3B50; tint all objects to the accent; low saturation.
- Use the same grade on every shot. No other hues except a single logo color.

## 8. Pacing and timing guide
- New visual event every **0.4–0.7 s** (Skin A) or **1.3–2.5 s** with continuous micro-motion (Skin B).
- The hook headline must be fully readable by **2.5 s**.
- Lead visuals and captions to the VO by 0–2 frames; never let them lag.
- Pre-roll whooshes 2–4 frames before the cut.
- Total length: 15–40 s, with the CTA taking about the last 3–5 s.

## 9. Scene-by-scene principles
1. **Hook:** strong image and kinetic title, impact or whoosh, frame 1 never static.
2. **Define / claim:** headline, then the icon or object; elements build in sync with the VO.
3. **Structure:** reusable layouts (Have / Don't Have boxes, "Through ___" series) so the viewer learns the pattern.
4. **Pattern break:** an empty frame, script "note…" and a chime, then the takeaway built word by word.
5. **CTA:** a clean card, a logo or follow line, music up or punchy pops, then fade or hard stop.

## 10. Recurring techniques checklist
- [ ] One-accent-color world, B&W or desaturated subjects
- [ ] Script or serif accent over condensed caps headline
- [ ] Word-synced captions (single word for A, phrase pairs for B)
- [ ] Staggered icon pop-ins with UI pops
- [ ] Blur-out section exits with a whoosh or chime
- [ ] A repeated layout template for parallel ideas
- [ ] Particle, shatter or orbit ambient motion on holds
- [ ] Opening impact, outro music lift
- [ ] Mix at −14 LUFS with VO dominant
- [ ] CTA end card with a logo and contact or follow line
