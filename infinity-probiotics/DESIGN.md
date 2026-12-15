# Design study · From ideas to the DM

Source is the uploaded `9155ec81841c2e4acc20a249038e3e32_720w.mp4`. The named reference path was unavailable for comparison. Scene numbers correspond to [MOTION.md](MOTION.md).

## How to read the layouts

**Target** · 1080 × 1920 at 60 fps, 1,068 frames over 17.80 seconds. All frame references map to the nearest target frame. Scene times are rounded to milliseconds. Coordinates, dimensions and type heights are scaled by 1.5 from the reference. Half pixels preserve the conversion precision. Colors and angles are unchanged.

The portrait canvas is **1080 × 1920**, 9:16, with center **(540,960)**. Origin is upper left. Positive x goes right and positive y goes down. Boxes use **x, y / width × height** in target pixels. Frames are zero-based. Measurements describe a single frame, so the framing can differ substantially a few tenths of a second away.

- **M** means measured from decoded RGB pixels using color or brightness thresholds. These are visible spans, sometimes including shadows or antialiasing. Allow several pixels at soft edges.
- **E** means visually estimated at the stated frame. Allow approximately 15–37.5 px, more on diffuse or partially hidden elements. Cropped boxes refer only to the visible part.
- Text, overlaps and reading order are visual observations. Interpretations of hierarchy and style are design judgments. No original layers, font metadata, vector paths or brand specifications were available.

## Visual system

Three recurring arrangements organize the argument. Cream pages pair realistic cutouts with dark text. Black pages isolate light subjects and glowing words. A second light arrangement carries a broad gray S-shaped band, a centered object and sometimes two pale copies cropped at opposite corners. The viewer repeatedly returns to the middle of the screen even as the props change.

Red usually identifies the word to read first. In the opener and keyboard scene it also carries the longest line. On black the surrounding glow expands its apparent weight. The white “still stuck” is an exception, large enough to compete with the red question above. The profile changes the reading task from following a caption to inspecting a screenshot.

## Palette sampled from the picture

FFmpeg decoded limited-range BT.709 YUV 4:2:0 to RGB. Frequent flat colors and medians are reported separately. Compression, glow and warm overlays change values across frames.

| Role | RGB hex | Evidence |
|---|---|---|
| Warm paper | `#FDF6EF` | M · dominant F82 and F552 |
| Pale paper | `#F9F7EF` | M · dominant F336 and F972 |
| Warm tint after pulse | `#FCF3EA` | M · dominant F660 |
| Dark field | `#030303` | M · F238 corner and F847 dominant |
| Ribbon | `#BCB7B2`, `#BAB5B0` | M · frequent flat fills F336 and F552 |
| Note | `#8E8E8E` | M · frequent gray F552 |
| Saturated emphasis | `#F5040A`, `#FA0209` | M · median red pixels F238 and F744 |
| Softer emphasis | `#F3242C`, `#FE3B42` | M · median red pixels F82 and F182 |
| Bright type | `#F9F6F7` | M · median bright pixels F238 |

Red samples select R > 200, G < 60 and B < 70. F238 bright samples use G > 110. These values describe the rendered result. The apparent black ink on paper, blue butterfly, multicolor lettering, gold emojis and red pin serve different roles from the recurring red text.

## Typography

**Observed** · The main lettering is a tightly spaced proportional sans serif with a double-storey “a”, round bowls, compact lowercase spacing and relatively tall lowercase forms. Supporting words look regular to medium. Emphasis has much heavier strokes and often larger size. Lines sit close enough that ascenders nearly meet the line above. Case follows the sentence, with “DM” in capitals. The script “Instagram” has connected strokes and a violet through magenta, red, orange and yellow progression. The profile contains separate small interface lettering.

**Estimated** · The main face resembles a neo-grotesque sans. Font family, weight numbers, tracking, point sizes and whether the script is outlined artwork are unresolved. Match visible glyph height and line width first. At F238 the light phrase is about 60 px tall versus 81 px for red. At F744 the red line spans about 160.5 px vertically including the descender. At F1020 the red capitals span about 78 px, while the surrounding white text occupies roughly 52.5–67.5 px. The hierarchy changes by scene.

## Layout atlas

### 01 · 0.000–1.633 · Ideas and content
- F0 E · Inverted gray glass bulb at 105,555 / 540 × 870, with metallic screw above left, luminous filament, fine internal wires, white edge reflections and a diffuse lower-right shadow. Barcode at 612,534 / 144 × 66. A faint square grid peeks out behind the glass.
- F82 E · Enlarged bulb occupies approximately 0,285 / 420 × 1485. Barcode at 660,250.5 / 240 × 108. “You've got the” starts around 240,712.5. “ideas and” sits below, then “content” steps right. M · Red union 303,798 / 630 × 265.5. A blue butterfly overlaps the right edge near (900,930). Small HD and 4K marks sit around 487.5,1680 / 322.5 × 42. Fine print is unresolved.
- The screw and barcode balance across the upper area. The red stack and butterfly take priority over the grid.

### 02 · 1.633–3.200 · Growth
F182 E · White disk at 226.5,195 / 627 × 627 replaces the head. Black suit, white collar, patterned tie, dotted lapels and folded arms form a centered triangular silhouette below. “But your” sits inside the disk over “growth?” with a dark question mark. M · Red letters 282,513 / 396 × 126. E · Glowing “still stuck” stretches across the lower torso near 105,1462.5 / 870 × 180. The disk establishes the first fixation and the large lower line supplies the answer.

### 03 · 3.200–4.083 · Because content
F238 M · White “Because” at 196.5,934.5 / 280.5 × 60. Red “content” at 501,912 / 381 × 81. The two lower edges align within 1.5 px. The taller red word appears to lift above the white phrase. Empty black space surrounds the single line.

### 04 · 4.083–4.883 · Without an audience
F283 M · White “without an” at 288,921 / 466.5 × 88.5. Red “audience” at 246,1014 / 582 × 114. The larger lower line projects past both ends of the upper one. Its glow extends below the measured letters.

### 05 · 4.883–5.967 · Noise
F336 E · “is just noise” at 202.5,652.5 / 682.5 × 142.5. The red word is tallest. Clown face at 330,817.5 / 442.5 × 412.5 with a faint square grid behind. A warm gray band about 210 px wide passes behind both. Pale enlarged faces crop into the top right and bottom left. The central face has stronger color and contrast than the copies. Its eyes sit immediately below the line of type.

### 06 · 5.967–7.483 · Audience and money
F446 E · “And the audience” spans 112.5,517.5 / 832.5 × 127.5, white then red. An open silver case filled with banknotes occupies about 210,630 / 630 × 592.5 above a dim grid. “is the real” sits at 562.5,1252.5 / 307.5 × 82.5 and red “money” at 180,1320 / 435 × 120. The two red words bracket the case diagonally. Soft edges and dark surroundings merge the case shadow into the field.

### 07 · 7.483–9.567 · Value
F552 E · Upright rectangular gray paper at 265.5,567 / 550.5 × 786, centered over the ribbon. A red pushpin around 504,547.5 / 94.5 × 105 overlaps the top. Shadow falls down and right. White “Value” near 345,682.5 / 390 × 126 sits above a dark rule roughly 427.5 × 15 at (327,850.5). Three black pictograms form a left column near x345. The white labels begin around x405 with centers near y954, y1075.5 and y1216.5. A crossed eye, target and crossed banknote accompany “No eyeballs”, “No impact” and “No earnings”. The pin is the only strong red accent.

### 08 · 9.567–11.283 · Instagram
F660 M · Combined lettering at 84,793.5 / 900 × 270. E · Script takes the upper 180 px, spanning nearly the entire width. The lower line reads “doesn't reward effort”. Dark side words flank bold red “reward”. The script descenders approach the lower text. The earlier red disk is translucent and outlined, centered near (540,960). It leaves no permanent badge.

### 09 · 11.283–12.683 · Strategy
F744 M · Overall 204,847.5 / 633 × 238.5. Red “strategy” at 207,924 / 627 × 160.5. E · Black “It rewards” sits tightly centered above it. The apparent center of the block is slightly left of canvas center. The reduced width creates more space around the claim than around the preceding brand lettering.

### 10 · 12.683–14.167 · Profile
F847 E · Rounded dark screenshot near 15,622.5 / 1042.5 × 735. Its upper bar carries “imran__visuals”, a small red indicator, notification badge and white utility icons. Below are the avatar, note bubble, display name, three statistics and a compact left-aligned bio. The visible counts read 19 posts, 504 followers and 68 following. The avatar and badges supply warm accents. A diffused edge separates the charcoal card from black. No additional kinetic caption covers the screenshot.

### 11 · 14.167–15.567 · Working hard
F919 E · Small technical marks near 375,270 / 322.5 × 45. Centered dark “Your content's” above one wide, heavy line. M · “working hard” at 93,774 / 898.5 × 159. E · Keyboard spans roughly 105,1065 to the lower-right crop, with rows sloping down to the right. A tan strip crosses the lower-left keyboard corner. The red headline remains legible in the gap above the keys. Peripheral keys look softer than the center.

### 12 · 15.567–16.233 · Smart
F972 E · “But not” at 307.5,702 / 442.5 × 117. M · Visible red “smart” spans 211.5,807 / 676.5 × 186. E · Yellow sunglasses face and pointing hand at 315,877.5 / 390 × 367.5 obscure part of the word. Pale cropped repeats at upper right and lower left echo scene 05. The foreground hand points toward the viewer. The ribbon remains behind the lettering.

### 13 · 16.233–17.117 · DM
F1020 M · Bright white envelope of “Hit the … button” at 229.5,931.5 / 618 × 69. Red “DM” at 462,918 / 156 × 78. The capitals share the baseline and carry the emphasis. Low-contrast fragments extend laterally. The phrase is plain lettering with no visible interactive button shape.

### 14 · 17.117–17.800 · Fix
F1061 M · White envelope at 369,939 / 337.5 × 61.5. Red “fix” at 451.5,915 / 112.5 × 81. “to” and “that” sit either side. The line contracts to about 55% of the preceding phrase's width while keeping the red word similar in height. Black negative space and residual glow remain to the end.
