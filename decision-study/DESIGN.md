# Design study · Decisions

The grid holds the sequence together while the type alternates between a speaking voice in italic serif and key ideas in heavy sans. Each scene gets one dominant object. The chart is the exception, where color separates four bars.

## Measurement convention

**Observed** descriptions come from the flattened reference. **Estimated** boxes are (left, top, width, height) in source pixels from the upper left, x right and y down. Two numbers give a point. Measurements use 4× enlargement of the sampled coordinate system. Allow ±8–20 px around soft boundaries and larger variation on moving objects. Text sizes describe visible ink. Typeface names, font sizes, source artwork, tracking and layer blending cannot be recovered reliably.

## Shared field and color

The first two scenes use near-white paper with a faint grid strongest near the center. The later field is gray with square spacing around 42–44 px and slight warm shading at left. The grid is much lower contrast than the fine black strokes. Maintain that relationship at phone size.

| Sample | sRGB hex | Evidence |
|---|---|---|
| White field | #FDFDFD | F30 at sample (10,10) |
| Blue plaque | #220C9B | F30 median blue region |
| Corner lime | #DEF9A9 | F65 at (10,10) |
| Gray field | #D9D9D9 | F150 at (10,10) |
| Puzzle | #7F17C4 | F280 violet region median |
| Bar interiors | #509EAC · #5D4FB4 · #C15685 · #E76C3B | F380 y174 at x53,78,102,126 |
| Target | #9F282D | F530 at (90,180) |

Sample locations in this table alone use 180 × 320 coordinates. These are decoded colors affected by compression and resizing. Amber ≈#F59B18, plum ≈#59365A and blue lettering ≈#285A74 are visual estimates. The bar colors vary vertically.

## Type and depth

The italics have pronounced stroke contrast, fine hairlines and narrow joins. The sans has a high x-height and close spacing. The condensed title has a separate, almost poster-like weight. Compare the width of “Problem” to the entire setup above it. For a mockup, fit the words to the measured line lengths before refining type size. Keep the brain and target shadows local. The dotted chart frames and empty puzzle sockets are part of the composition.


## 01 · Did You Know? · 0.000–1.635 s

Reference pose F30 · 1.001 s

The opening grid is almost white. A saturated indigo plaque carries two tight lines of heavy white sans. The rounded counters, blunt terminals and compact spacing give it a geometric appearance. A lime sphere breaks the top-right silhouette. Its bright upper left and dark underside suggest volume.

At F30 the plaque occupies approximately (88,328,520,336), centered slightly left of x360. Corner radius ≈70. Text starts around x150, y393 with a cap height near 88 and line spacing ≈106. The sphere is about 110 across at (466,286). The question reads first, the ball second. Leave the lower half mostly empty.

## 02 · Research shows · 1.235–2.503 s

Reference pose F65 · 2.169 s

Lowercase indigo sans “research” spans roughly (80,640,540,65). “shows” is black, high-contrast italic serif directly underneath, about 270 wide. “that” sits apart near (345,885), shifting right later. The reading path makes a descending diagonal. A broad pale gray tapered curve crosses behind it. Cropped lime points at upper left and lower right balance the negative space. The white grid remains.

## 03 · 35,000 decisions · 2.503–6.473 s

Reference pose F175 · 5.839 s

The paper changes to light gray. The initial header around (210,220,300,115) pairs bold upright “Your Brain” with italic “Makes over”. A photoreal cream brain with dark creases and a soft lower-right shadow sits inside a fine broken circle.

At F175 the circle is about (175,280,370,370), the brain ≈(220,358,290,232). Orange numerals occupy (196,737,375,80) inside a diffuse amber halo. The two italic lines begin around (153,900) and (153,967), with roughly 55 px ink height. The color and size of the number pull attention down from the brain. The second line extends nearly to the right edge.

## 04 · Problem solving · 6.340–9.543 s

Reference pose F282 · 9.409 s

A purple four-point sparkle crops against the upper right. Italic setup copy at x100 y225 leads into an exceptionally narrow, heavy upright display face. “Problem” and “Solving” form a block near (92,368,490,330). Tall stems and tiny counters increase density. Black grades toward gray down the second line. “Methods” returns to italic at y707. A violet gradient puzzle piece occupies (320,844,224,224), with a diagonal silhouette. The separate dot and negative sockets make the icon readable at small size.

## 05 · Decision chart · 9.543–13.747 s

Reference pose F380 · 12.679 s

Italic “Your / decisions become” starts near (85,194), about 450 wide. Four equal-width gradient columns stand on y760. Approximate boxes from left to right are (180,630,68,130), (278,520,68,240), (375,590,68,170), (469,460,68,300). A thin angled line starts above the first bar, changes direction several times and ends in an upward arrow at ≈(490,378). There are no axis labels or numeric units.

Three italic benefits stack below. Their dotted outlines have solid corner nodes like selection handles. Centers are near x350 at y840,955,1060, widths around 240–285 and heights 70–85. Their hierarchy follows the spoken order. The third column dips, so preserve the uneven progression.

## 06 · Smart decisions · 13.580–15.682 s

Reference pose F450 · 15.015 s

A much smaller two-line italic statement replaces the graph. At F450 its ink occupies roughly (174,585,382,125), left aligned within a centered block. “Luck” has an initial capital. Thin serifs and a restrained charcoal tone keep the sentence quiet. A sharp dark plum sparkle sits near (25,85,220,220), while a larger defocused counterpart cuts through the lower-right border. Two translucent gray curves cross below the words.

## 07 · Trained skills · 15.649–17.885 s

Reference pose F520 · 17.351 s

A compact stack near (238,344,245,200) begins with two lines of dark italic serif. “SKILLS” changes to a bold blue uppercase sans with roughly 52 px cap height. The foreshortened red and white target below is about (248,594,250,350). A soft shadow falls below left. The shaft runs almost horizontally from the bullseye toward x625 around y770. The blue word and red center create two successive focal points.

## Registration guide

These alignments are derived from estimated ink boxes. For another 9:16 artboard, multiply x and width by the new width divided by 720, and y and height by the new height divided by 1280. Preserve the artwork proportions when cropping.

| Scene | Primary alignment | Depth order from back to front | Detail to check at phone size |
|---|---|---|---|
| 01 | Plaque center x348, type inset ≈62 | Grid, plaque, white question, lime sphere | Sphere crosses upper edge without covering the settled question |
| 02 | Shared left edge near x70 | Paper, sweep, type, corner accents | Keep the changing “that” separate from “shows” |
| 03 | Ring center x360, lower copy left x153 | Grid, glow and shadows, circle, brain, count and copy | Keep the final word inside the right edge |
| 04 | Display block left x92, icon center x432 | Gray grid, corner accent, title and icon | Preserve light gaps in the heavy letters and puzzle sockets |
| 05 | Bar group center x359, label center ≈350 | Grid, columns, line, labels and handles | Preserve the fine path through the gaps |
| 06 | Copy midpoint x365 | Grid, crossing strokes, corner stars, type | Leave open space around the small sentence |
| 07 | Copy midpoint x361, target center ≈373 | Grid, shadow, concentric rings, shaft | The shaft passes through the center and extends right |

Depth order is a reconstruction suggestion. Where elements never intersect, the render does not establish stacking order. The chart handles and dotted frames belong to the visible design. No editing interface can be inferred from them.

### Distinguishing scale from color

At F520 the red area spans roughly (280,632,192,276), inside the larger white target. A red-only measurement excludes the white edge and shadow. At F380 the four measured interior heights are about 132, 240, 172 and 304 px. Small differences from the rounded layout boxes above reflect the sampling grid and threshold. Use the rounded boxes for composition and the motion tables for timing.
