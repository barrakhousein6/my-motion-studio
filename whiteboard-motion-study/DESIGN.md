# DESIGN.md — Whiteboard Health Motion Study
**Revision:** 0.1 / HTML preview only · **Reference:** user-supplied 17.53 s picture · **Canvas:** 720 × 1280 (9:16), 30 fps.

## 1. Evidence convention

- **[O] Observed:** visible in decoded frames, or directly measured by FFprobe/FFmpeg. Frame IDs are zero-based. Coordinates use top-left origin and native reference pixels, x right / y down.
- **[E] Estimated:** measurements approximated from rendered pixels, visual bounds, or reverse-engineered timing; not the source project settings.
- **[P] Preview:** intentional implementation choices, not claims about the reference. All raster art is newly generated. No reference frames, audio, account watermark, or branded imagery are included as output assets.
- Exact edit-layer geometry, font family, original comp settings, art origin and authoring software cannot be recovered from an H.264 export.

## 2. Visual concept

[O] Overhead, orthographic-looking educational whiteboard, with vivid shaded illustrations arranged as paired examples. A white-shirted hand introduces the motion by underlining navy labels with a red marker. The whiteboard takes up the full picture and has a thin rounded silver rim; the upper half is information-heavy and the lower portion is open for the hand. The scene reads as a live physical board but we cannot tell whether it was physically filmed, composited or generated.

[O] Rows 1–2 create a left-to-right pairing: anatomical subject on the left and item/lifestyle illustration on the right. Labels align beneath the objects; the marker moves over them (foreground occlusion). A centered follow CTA replaces the grid for the final scene. No slide title or extra explanatory paragraph is visible. The source's small account watermark sits near (360, 933) throughout; it is documented for analysis but omitted from the new project.

[P] Retain the whiteboard grammar and busy upper/clear lower hierarchy with original imagery. Labels in the preview describe the depicted objects (e.g., MEDICINE USE, ADDED SUGAR) rather than republishing unverified causal health claims. The adjacent subjects do not establish a clinical causal relationship. English kept because reference is English. The source’s generic follow call-to-action is retained. The preview has no account/brand identifier.

## 3. Scene composition and exact cuts

| Scene | Frames inclusive | Picture time (start inclusive, end exclusive) | Observed subject / label (transcribed from reference) |
|---|---:|---|---|
| 01 | 0–150 | 00:00.000–00:05.033 | KIDNEYS / TOO MANY PAINKILLERS; LIVER / TOO MUCH ADDED SUGAR |
| 02 | 151–278 | 00:05.033–00:09.300 | BRAIN / STAYING UP LATE; HEART / TOO MUCH JUNK FOOD |
| 03 | 279–438 | 00:09.300–00:14.633 | LUNGS / LOTS OF FRIED FOOD; BONES / TOO MUCH COLA |
| 04 | 439–525 | 00:14.633–00:17.533 | Blue phone, speech/add-person icons; TYPE YES AND FOLLOW FOR MORE |

[O] Cut boundaries verified with consecutive decoded frames (150→151, 278→279, 438→439). Picture ends after frame 525; duration 526/30 = 17.533333 s. The container reports 17.644308 s (longer declared audio track).

### 3.1 Bounding boxes (reference, native pixels)

| Scene / item | Illustration x,y,w,h [E] | Navy label x,y,w,h [O/E] |
|---|---|---|
| S1 kidneys | 37,54,312,253 | 71,313,245,54 |
| S1 medicine | 405,54,268,254 | 387,313,307,55 |
| S1 liver | 41,426,328,224 | 75,654,237,52 |
| S1 sugar & cola | 378,380,314,268 | 384,652,311,53 |
| S2 brain | 65,113,262,203 | 79,315,231,49 |
| S2 late-night vignette | 396,112,288,198 | 405,315,271,50 |
| S2 heart | 106,383,172,235 | 79,613,232,50 |
| S2 fast food | 392,402,300,214 | 403,614,278,49 |
| S3 lungs | 61,56,278,262 | 68,321,259,52 |
| S3 fried food | 376,74,322,244 | 393,321,292,53 |
| S3 pelvis | 61,385,281,248 | 69,638,258,51 |
| S3 cola | 442,389,222,244 | 393,638,292,51 |
| S4 smartphone collage | 140,115,447,459 (includes badges) | 58,579,605,69 |

Label boxes were extracted from a dark-blue connected-component mask at the first decoded frame of each scene, after 3 px binary closing; antialiased edge uncertainty ±2–4 px. Illustration bounds are manually estimated from full-resolution frames (uncertainty ~5–15 px including drop shadows). Coordinates cannot identify original transformed layer bounds. The CTA has a slightly different composition, in which the large image center is ~360,345; the label is close to full-width.

[O] Subject centers are around x=193/541. First label row near y=340. Second row varies (S1 y=679, S2 y=639, S3 y=664). Whiteboard hardware sits within 5–9 px of edge. Illustration-to-label spacing is minimal (often 0–10 px). Marker tip travels x~65–680 and y~374–735; arm occupies much of lower/right image and is clipped by the board edge.

## 4. Typography

[O] All-caps white heavy condensed sans, upright, very narrow proportions, nearly uniform stroke, tight single-line tracking, centered in rounded navy rectangles. Typical label cap height ~28–39 px, CTA ~40–45 px (visual estimates). Long phrases have reduced apparent size or width compression. Rect corners roughly 16–20 px radius. Small white watermark has shadow/outline, not part of new preview.

[E] Typography resembles a condensed display face (e.g., Oswald Bold / Barlow Condensed Bold); exact font and font size cannot be confirmed from encoded pixels. Weight likely ~700–900.

[P] Bundle unmodified Oswald Bold TTF with SIL OFL notice. In Canvas, set nominal 40 px or 48 px CTA, reduce until it fits label interior, use center alignment. Labels remain editable data strings, not embedded in artwork. Navy pill corner radius 16 px. Text #FFFFFF. No source watermark in preview.

## 5. Palette and materials

Measured sample values are decoded RGB, not source design tokens; compression and BT.709 range conversion may slightly affect values.

| Role | [O/E] sampled range or representative | [P] token |
|---|---|---|
| Board top / clear background | #EFF0F3 (sample), #F4F4F4 | #F3F5F7 |
| Board lower clear background | #E1E2E9 to #EDEEF1 | #E4E7EA |
| Navy label (left) | #022349, #002049, #03254B | #06274D |
| Navy label (right) | #071B3D, #081A3B, #091F44 | #082443 |
| Label ink | near white (#F7F7F7, estimate) | #FFFFFF |
| Marker stroke | saturated red/scarlet to pale orange-red (estimate) | #E94836 → #F69074 |
| Rim / hardware | cool silver gray | #B9C0C5 |
| Organs | warm terracotta/red, pink, ivory with blue/red vessels | supplied generated sprites |
| Lifestyle objects | amber, dark brown, gold/red, cool blue night scene | supplied generated sprites |

[O] Art has stylized realistic 3D depth, highlight/shadow, smooth curved contours and slight cast/contact shadows. Background remains neutral. Night vignette is a dark-blue contained rectangle with rounded corners.

[P] Whiteboard gradient, subtle inset rim, newly generated alpha-separated artwork, controlled sprite motion. No web requests or external assets required by offline preview.

## 6. Layer system / hierarchy

Bottom to top: board backdrop/rim → illustrations → editable label rectangles / live text → marker lines → arm & marker → (source only) watermark. At a given cue, eye follows image, caption, red line, then hand; upper versus lower spatial balance remains stable across cuts. Foreground arm occludes the underlying illustrations when travelling; it is never artificially placed behind the labels.

[P] Atlas sprites each have explicit source crop and independent destination rectangle. Motion is evaluated from time/frame rather than wall-clock CSS keyframes. Minor individual bob, breathing-like scale and wrist motion are intentionally added to satisfy non-still-image brief. CTA phone has its own subtle rotation/scale, and a newly drawn small speech bubble reveals late; this approximates the observed smaller bubble appearing, not a literal copy.

## 7. Asset generation log

Built-in ChatGPT Image generation (original, transparent assets). No reference bitmap used as an edit target.

- **sprite-atlas.webp** (source PNG 1254 × 1254, transparent RGBA; WebP converted with alpha): 4×4 original sheet with 12 separate educational illustrations, smartphone icon, hand/cuff sprite. Prompt: `Generate ONE transparent PNG sprite atlas for an original educational whiteboard motion graphics video. Scientific-educational 3D semi-realistic clean medical cutout illustration style, realistic dimensional shading, vibrant natural reds/russets, crisp silhouettes, soft subtle shadow. EXACT orthogonal 4 columns × 4 rows equal square cells, square overall image, each subject centered within its own cell with generous 10% transparent gutter, never any overlap or divider; every subject must be fully contained in its cell. Reading left to right row 1: pair of human kidneys with central red and blue blood vessels; amber medicine bottle with white cap and loose tablets; human liver and small gallbladder; white sugar cubes and glass of dark fizzy cola. Row 2: pink human brain side view; rectangular miniature vignette of a tired person using a smartphone in a dark blue room at night; anatomical human heart with vessels; cheeseburger and fries and pizza slice. Row 3: pair of human lungs and trachea; fried chicken pieces and French fries on white plate; ivory human pelvic skeleton front view; glass of cola with ice and unbranded red-cap cola bottle. Row 4: dimensional blue smartphone with blue speech bubble and red add-person badge; photorealistic top-down right hand of an adult wearing white long sleeve, holding a small white marker with a red drawing tip pointed diagonally upper-left, wrist trailing lower-right, entire hand and short cuff visible; leave final two cells entirely transparent. The hand is an independently movable sprite, with visible red marker tip. No text, no lettering, no numbers, no watermarks, no background, no grids or borders. Ensure stable precise 4x4 placement across the full square atlas.`
- **marker-hand.webp** (1024 × 1536 RGBA WebP): independent long-sleeve hand/marker sprite. Built-in ChatGPT Image prompt: `Create a single photorealistic cutout prop for an original educational whiteboard animation. Overhead view of the back of an adult right hand holding a white dry erase marker with a red nib, writing on an imaginary vertical whiteboard. The RED NIB is the very top-left point of the cutout, pointing diagonally up-left; natural curled fingers and thumb gripping the marker, the hand located in the upper third of the image. A very long forearm in a crisp white cotton shirt sleeve with subtle realistic folds extends down and slightly right, occupying the lower two thirds of the image. The sleeve is long enough to reach off the bottom when the nib is around the upper part of a 720x1280 whiteboard. The bottom of the sleeve can end at the bottom edge. The whole hand and marker visible. Soft overhead studio daylight, accurate anatomy, neutral colors, very clean silhouette, slightly warm skin. Single isolated sprite on truly transparent background, no text, no writing, no board, no shadows outside silhouette, no other objects. Portrait 2:3 framing with no huge empty padding around the sleeve. The marker must be a clean straight white cylinder with a RED drawing tip at top-left.`
- `assets/oswald-bold.ttf`: Oswald Bold licensed under SIL Open Font License 1.1; see `assets/OFL.txt`.

## 8. Preview vs source

The source is a flattened video, not an editable project. The recreation is a motion study with fresh artwork and neutral copy; no pixel-identical asset matching is claimed. New image proportions differ slightly from the original. Sprite animation is 2D translation/rotation/scale with a synchronized line reveal, not fully articulated live-action video or anatomical 3D rig. No factual health endorsement is implied. No final video has been rendered.
