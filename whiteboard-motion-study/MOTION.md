# MOTION.md — Reference reverse-engineering & editable preview
**Revision:** 0.1 · **Scope:** analyze, create original assets, interactive HTML preview, no movie export.

## 1. Evidence & method

- **[O]** directly observed in decoded picture/audio data. **[E]** visual/quantitative estimate; not a recovered authoring property. **[P]** new editable preview implementation.
- OpenMotion reference-reading workflow applied: full source inspection, native-frame cut checks, object/track inventory, coordinate extraction, representation chosen by shared motion, explicit known gaps. OpenMotion Cloud MCP was not connected/available in this session; the project is a standalone HTML/Canvas implementation, not a native OpenMotion Cloud project or export.
- Source: user's uploaded MP4; SHA-256 `8cd75b2075d145c449531ad08b9d1eb8294bf3d5c44ed4d6edbbbf27fdf39799`.
- FFprobe: H.264 High, 720 × 1280, 30/1 nominal and average fps, yuv420p BT.709, 526 video frames, picture duration 17.533333 s. AAC HE, stereo, declared 44.1 kHz, audio duration 17.644308 s; container 17.644308 s. Reference was decoded locally (source not uploaded to GitHub). Picture times use frame index / 30.
- FFmpeg extraction: overview 2 frames/s, finer 5 frames/s (every 6th source frame), full-res frame 0 and first frames 151,279,439; frame 525. Native consecutive strips 148–154, 276–282, 436–442; animation examples 20–30,48–58,96–106,135–145,463–473. Scene change detector `select='gt(scene,0.25)'` proposed 3 cuts, all visually verified on both sides. Label boxes and colors from decoded RGB mask; marker timings via visual strip plus approximate red-pixel horizontal coverage (occlusion confounds threshold results).
- No original project, editable tracks, font metadata, shutter angle or motion graph supplied. Color masks and frame inspection measure visible results, not original keyframe values.

## 2. Exact scene boundaries (picture timeline)

| Scene | Start frame / time | Last picture frame / time | Exclusive end | Duration | Edit |
|---|---|---|---|---|---|
| 1 | 0 / 0.000 s | 150 / 5.000 s | 151 / 5.033333 s | 5.033333 s | Already on board at first frame |
| 2 | 151 / 5.033333 s | 278 / 9.266667 s | 279 / 9.300000 s | 4.266667 s | Hard cut: entirely new grid |
| 3 | 279 / 9.300000 s | 438 / 14.600 s | 439 / 14.633333 s | 5.333333 s | Hard cut: entirely new grid |
| 4 | 439 / 14.633333 s | 525 / 17.500 s | 526 / 17.533333 s | 2.900000 s | Hard cut: phone and CTA |

[O] No crossfade, flash, wipe or zoom at the three hard cuts. Hand pose and line state reset at each cut; background retains composition. Final CTA holds through last picture; no fade-to-black. Frame 526 is an exclusive duration boundary, not a decoded frame.

## 3. Track inventory

| Track | Observed behavior | Verification limit | Preview implementation |
|---|---|---|---|
| Board/rim | stationary; consistent overhead-looking framing | physical camera/lens not recoverable | static 720×1280 gradient + rounded rim |
| Illustrations, first three scenes | present on first frame of scene, hold in fixed positions, no clear large translations or rotation | subtle internal generated variation may exist; exact pixel stability not asserted | separate sprite crop per object; tiny deterministic bob/scale + active emphasis |
| Label and ink | visible throughout, no entrance, opacity appears solid | alpha cannot be separated from compressed composited video | editable text + rounded rect, fixed 100% opacity |
| Red stroke | progressive left-to-right underlining; persists once drawn; reset at cut | source mask/brush engine not known | procedural path sampled to current progress, same endpoint follows nib |
| Hand/marker | moves to leftmost label, draws, lifts/glides to next; mostly solid, sometimes appears slightly soft during fast travel | exact pivot, rotation, scale, wrist articulation not known | separate alpha sprite using nib anchor, interpolated position and small wrist rotations |
| CTA phone | large graphic already visible at cut; smaller chat badge becomes visible within initial ~0.2–0.5 s | exact in/out scaling, path and graphic separability unknown | low-amplitude phone float; small bubble reveal from local scale/opacity |
| Overlay account mark | steady, central lower-area | source account ID not needed for reproduction | omitted, no impersonation |

## 4. Motion details by scene

All **drawing windows below are estimates** based on decoded frames, and are the **preview key ranges** (integer frame anchors). The reference's original keyframes are not embedded. Pinpoint exact edit boundaries are [O]; drawing window anchors are [E/P]. Stroke extent in source varies; lines are visibly imperfect/human-like, not perfectly horizontal.

Each row lists the motion of the red nib from start to finish, after a hold/lift/travel. Coordinates x,y in 720×1280. Nib down is line reveal; during travel line stays drawn and the hand moves without ink. Positions match or approximate the visible stroke geometry; end x can be short of label width.

| Scene / target | Draw frames (inclusive anchor) | Global seconds [E/P] | Start → end nib (px) [E/P] | Prior pose / follow-up |
|---|---|---|---|---|
| 1 Kidneys | 24→36 | 0.800→1.200 | (70,380)→(307,378) | f0 nib around (88,728); raises by f18; pause before stroke |
| 1 Medicine | 54→76 | 1.800→2.533 | (390,380)→(660,377) | move across top row; hand crosses right column |
| 1 Liver | 99→114 | 3.300→3.800 | (75,724)→(307,719) | diagonal return down-left; pause ~3.0–3.3 |
| 1 Sugar | 133→150 | 4.433→5.000 | (386,724)→(610,718) | traverse lower row; cut before complete withdrawal |
| 2 Brain | 168→180 | 5.600→6.000 | (79,378)→(304,376) | reset nib around (90,700), move up-left |
| 2 Sleep | 192→205 | 6.400→6.833 | (406,378)→(655,376) | fast rightward transfer; no ink on gap |
| 2 Heart | 220→234 | 7.333→7.800 | (80,676)→(294,673) | move down-left across illustrations |
| 2 Fast food | 248→265 | 8.267→8.833 | (407,676)→(630,673) | move right; return tip toward left at ~9.0–9.3 |
| 3 Lungs | 302→312 | 10.067→10.400 | (67,388)→(317,384) | reset near (88,731); moving by ~9.6 |
| 3 Fried food | 324→343 | 10.800→11.433 | (395,388)→(674,383) | across top row; right arm clipped |
| 3 Bones | 368→384 | 12.267→12.800 | (68,703)→(320,699) | down-left return, noticeable pose hold around 12.0 |
| 3 Cola | 393→409 | 13.100→13.633 | (395,703)→(640,700) | right transfer; then drops to rest around (360,925) before cut |
| 4 CTA | 460→486 | 15.333→16.200 | (82,687)→(518,673) | initial lower-left hold; visible line lengthens f463–473; end hold until f525 |

**Per scene notes**
- S1: [O] All four illustrations are already visible at f0. The initial hand is parked lower-left. Consecutive frames 20–30 show the tip dwell then travel along the left top label. f48–58 show the lifted/rightward transfer and approach; f96–106 show progressive red ink on lower-left. f135–145 show underlining right bottom while forearm covers part of drawing. The marker lines remain until frame 150. [E] Hand size around 270×320 px (excluding arm) with slight perspective/orientation change.
- S2: [O] abrupt switch to a brain, dark rectangular night scene, anatomical heart and fast-food graphic; first rows are slightly higher/shorter than S1. Initial marker pose lower-left, then same reading order. Final right-bottom line ends before the edge; hand returns left near scene end.
- S3: [O] lungs, fried food, pelvis and cola; same paired-grid logic. At about 13.8–14.6 s, hand drops lower, leaving the four completed underlines visible before next cut.
- S4: [O] Large bright phone composition and one wider label; a secondary small chat bubble appears below/to the left of the larger bubble in early consecutive CTA frames. The marker stays at lower-left briefly, draws a long slightly rising line gradually, then holds at its endpoint until last picture. No CTA cut-out before end.

## 5. Keyframe / easing specifications (preview, not source authoring)

Use normalized segment progress u = clamp((f-a)/(b-a),0,1), with f continuous during playback and exact discrete frames during stepping. Each cut selects exactly one composition by frame number. Position and line reveal are bound to the same progress function.

| Property | Visible source estimate | New preview controls |
|---|---|---|
| Hand position | mostly held then accelerated, glide and settle; drawing approximately monotonic left-to-right | move between endpoints with cubic smoothstep 3u²−2u³, and a lift arc y−30 sin(πu); hold first 3–5 frames. During drawing, use 0.12×smoothstep + 0.88×linear progression. |
| Hand wrist rotation | small changing apparent angle; true layer rotation cannot be isolated | pivot exactly at nib. Draw ±1.2° sinusoidal wrist adjustment; travel ±4°; held ±0.5° |
| Hand scale | roughly consistent hand size; observed apparent variation could be pose or perspective | 0.99–1.01 micro scale, pivot nib; no large zoom |
| Hand opacity | visually solid where present; clipped near edges | 1.0, alpha from generated cutout, no fade or abrupt mid-scene invisibility |
| Illustrations position | large-scale layout static | ±3.7 px vertical sine bob, phase-staggered; deterministic per time |
| Illustrations scale | stable in reference | subtle 1.00↔1.018; active item gets smooth 1.00→1.045→1.00 emphasis. Heart/lungs pulse slightly during focus. |
| Illustrations rotation | no clear deliberate roll in source | ±0.5° for organ/prop; phone ±1.2° |
| Text/label transform, opacity | stable, no evident entrance/exit animation | position/scale/rotation fixed, opacity 1 |
| Red line reveal | left→right, line stays | line path points from exact nib start to current progress; varying red→light red stroke, rounded tip, 4–6 px, slightly irregular sinusoidal y. Clipped to 0–100% progress; no ink during lift. |
| CTA secondary bubble | observed added/visible within first fractions of second | P: f442–453 opacity 0→1 and scale .65→1.07→1.0 eased out, timed separate from main phone |
| Camera | locked overhead appearance, no clear pan/dolly/zoom/shake | static, no extra camera effect |
| Transitions | hard cuts at f151, f279, f439 | exact hard cuts, no overlap or transition padding |

[O] Fast passes appear a little soft on some hand/marker edges (e.g., when returning from right to lower-left). Motion blur could be intrinsic motion/exposure, generation or encoding. [E] No reliable shutter angle or pixel-perfect exposure kernel; light directional smear only. [P] Simulate restrained travel blur with small layered offset exposures drawn at preceding frame times for 2–4 px visible trail; leave static graphics sharp. Not a claim of original shutter setting.

## 6. Masks, reveals, and compositing

- [O] Red lines are drawn progressively, not all shown at entry. The line is behind the marker nib and remains after hand leaves. Underline disappears only at scene cut.
- [O] Artwork is clipped by whiteboard boundary only when hand passes over/outside. Original alpha format unknown; visible soft shadows suggest compositing or physical lighting.
- [P] Alpha atlas source window clips each isolated image, hand separately clipped to 720×1280; Canvas path reveal derives from the current nib coordinate using a sampled curve, no full-frame raster bake. Nib anchor transforms around itself so neither rotation nor scale breaks contact. Board/stroke/sprite/text groups remain separately editable.

## 7. Audio and synchronization

[O] Reference contains AAC stereo audio. Local mono PCM analysis at 22050 Hz yielded ~17.532 s decoded samples, full-file RMS ~−17.1 dBFS, peak ~−4.1 dBFS. Scene RMS: S1 −16.8, S2 −17.1, S3 −17.2, S4 −17.8 dBFS. `silencedetect=noise=-35dB:d=0.08` candidate quiet gaps:

| Quiet window (s) | Nearest visual event | Observed relation / limit |
|---|---|---|
| 2.437–2.548 | near S1 second underline finish (~2.53) | temporal proximity only |
| 4.801–4.911 | before cut 5.033 | gap precedes new board |
| 6.869–6.961 | after S2 second underline | candidate pause during down-left move |
| 9.027–9.173 | before cut 9.300 | gap precedes next board |
| 11.698–12.099 | S3 transfer and pause | longest detected pause, between second and third lines |
| 14.553–14.728 | overlaps cut 14.633 | likely section boundary; not proof of beat sync |
| 15.457–15.604 | CTA drawing | quiet gap while line advances |
| 17.388–17.532 | end hold | quiet tail |

Actual audio listening/transcription, musical tempo, voice-to-word alignments and whether marker sounds are synchronized were **not verified**. Silence and RMS are waveform measurements, not evidence of speech or music type. No beat grid fabricated. [P] Preview kept silent intentionally: no copyrighted/reference soundtrack is republished to GitHub; no final video or voice generated. Timeline includes scene and stroke cue boundaries, ready for future rights-cleared audio timing. Silence in HTML is an implementation decision, not a claim that source is silent.

## 8. Implementation and review gates

- Browser Canvas dimensions fixed 720×1280, native source coordinate system, 30 fps conceptual playback. HTML preview includes play/pause, scrub, frame step, scene jump, restart, looping and playback speed. `renderAt(seconds)` deterministic for future render integration; no external libraries required.
- New static image files are **not** played back as a slideshow; independent illustration transforms plus a continuously moving foreground arm and dynamic line reveal generate animation per frame. No video tag or original reference clip used.
- Design choice: still-image sprites are animated in 2D, not generated per-frame photorealistic video. Pose articulation differs from source; wrist and finger movement approximate.
- Node Canvas snapshots at representative moments and adjacent cuts were checked for image loading, clipping, label visibility, correct scene boundaries and end holds. The local Chromium executable was missing, so browser CSS/mobile layout could not be directly verified; control logic was tested via a DOM shim. Final MP4 rendering not requested and not performed.
- Future step: review HTML, adjust timing/copy/asset sizes, supply rights-cleared audio, then integrate into an authenticated OpenMotion editor or other compatible render pipeline only after approval.
