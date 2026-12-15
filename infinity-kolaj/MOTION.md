# Infinity Probiotics · Motion

[Design and copy](DESIGN.md) · [Animation source](motion.js) · [Timing data](copy.js)

The 720 × 1280 composition runs for 3,665 frames at 60 fps. Four chapters share six motion sequences. The GSAP timeline drives a single time value. Each scene stretches its own sequence to fit the boundaries below. The voice recording stays at its original speed.

## Timeline in seconds

Start is inclusive and end is exclusive. Times are rounded to milliseconds. The four cues in each row follow the event order in the corresponding section below. They describe programmed animation times, not measured word boundaries.

|Scene|Chapter|Sequence|Start|End|Duration|Four cues in order|
|---|---|---|---:|---:|---:|---|
|1|1|Hook|0.000|2.333|2.333|0.300 · 0.700 · 1.000 · 1.500|
|2|1|Dial|2.333|5.383|3.050|3.000 · 3.300 · 3.800 · 5.000|
|3|1|Swipe|5.383|8.450|3.067|5.700 · 6.100 · 6.667 · 7.100|
|4|1|Fold|8.450|11.517|3.067|8.900 · 9.100 · 9.600 · 10.000|
|5|1|Recap|11.517|13.100|1.583|11.833 · 12.067 · 12.300 · 12.500|
|6|1|Closing|13.100|14.933|1.833|13.500 · 13.900 · 14.250 · 14.400|
|7|2|Hook|14.933|18.200|3.267|15.353 · 15.913 · 16.333 · 17.033|
|8|2|Dial|18.200|20.050|1.850|18.604 · 18.786 · 19.090 · 19.817|
|9|2|Swipe|20.050|22.700|2.650|20.324 · 20.669 · 21.159 · 21.533|
|10|2|Fold|22.700|25.450|2.750|23.104 · 23.283 · 23.731 · 24.090|
|11|2|Recap|25.450|28.400|2.950|26.040 · 26.475 · 26.909 · 27.282|
|12|2|Closing|28.400|30.290|1.890|28.812 · 29.225 · 29.586 · 29.740|
|13|3|Hook|30.290|32.550|2.260|30.581 · 30.968 · 31.259 · 31.743|
|14|3|Dial|32.550|35.700|3.150|33.239 · 33.548 · 34.065 · 35.304|
|15|3|Swipe|35.700|38.060|2.360|35.944 · 36.252 · 36.688 · 37.021|
|16|3|Fold|38.060|41.560|3.500|38.574 · 38.802 · 39.373 · 39.829|
|17|3|Recap|41.560|43.980|2.420|42.044 · 42.401 · 42.757 · 43.063|
|18|3|Closing|43.980|46.090|2.110|44.440 · 44.901 · 45.304 · 45.476|
|19|4|Hook|46.090|48.350|2.260|46.381 · 46.768 · 47.059 · 47.543|
|20|4|Dial|48.350|51.050|2.700|48.940 · 49.206 · 49.648 · 50.711|
|21|4|Swipe|51.050|54.100|3.050|51.365 · 51.763 · 52.326 · 52.757|
|22|4|Fold|54.100|56.760|2.660|54.490 · 54.664 · 55.097 · 55.444|
|23|4|Recap|56.760|59.350|2.590|57.278 · 57.660 · 58.041 · 58.369|
|24|4|Closing|59.350|61.083|1.733|59.728 · 60.106 · 60.437 · 60.579|

## Cue order and movement

1. **Hook** — Disk reaches radius 156 px, cutout lands, headline reaches 109% scale, headline settles. The cutout rocks with an 8° cosine envelope. Chapters two through four peel away the preceding dark card during the first 15 master frames.
2. **Dial** — Pan finishes, headline finishes, accent settles, needle reaches noon. Translate the groups left over 720 px with horizontal blur peaking at 9 px. The paper moves at one fifth of that distance. The needle rotates from 210° through 300° to 360°.
3. **Swipe** — Ring reaches outer radius 525 px, finger reaches the cutout, cutout exits, stroke finishes. The artwork rises in front of the opening. Its exit follows a power curve with exponent 1.7. The finger reverses independently.
4. **Fold** — Cutout nears its resting position, letters finish, beam goes dark, beam returns. Intersect a diagonal mask with a rough moving edge. Clip the light to the disk and vary its opacity between 0 and 0.83.
5. **Recap** — First, second and third check strokes start, then the last finishes. A widening diagonal tear exposes the artwork. The words rise eight master frames apart. The checks start fourteen master frames apart.
6. **Closing** — Accent dot appears, disk reaches radius 225 px, hand and halo settle, final glyph appears. The charcoal edge descends from the upper right. Character count advances in steps. Hold the completed card until the next chapter or end.

## Playback and editing

Master boundaries are 0, 140, 323, 507, 691, 786 and 896. Within a scene, linearly map elapsed time to the corresponding master interval. Indexed positions interpolate linearly. Fast arrivals use cubic ease-out. Letter pops use 1 + 2.5(t − 1)³ + 1.5(t − 1)² for normalized progress t.

The local player follows assets/voice.mp3, which lasts 61.07425 seconds. Editing a scene end moves the next start. Check the spoken phrase after moving a boundary. The final composition ends at 61.083333 seconds. The browser editor regenerates both Markdown files on export.
