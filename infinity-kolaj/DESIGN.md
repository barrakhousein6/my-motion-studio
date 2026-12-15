# Infinity Probiotics · Design

[Motion and cue times](MOTION.md) · [Editor](editor.html) · [Styles](style.css)

## Composition

The canvas is 720 × 1280 with a vertical centerline at x = 360. Use photographic cutouts over a colored disk, a small italic prompt and a condensed display headline. Keep the product label in color. The last card reverses the contrast on a charcoal field.

|Role|Color|Application|
|---|---|---|
|Accent|#c15e37|Disks, ring, check marks and dial payoff|
|Ink|#292725|Main typography, dial pointer and swipe mark|
|Paper|#eee9dd|Light scenes and return wipes|
|Charcoal|#282727|Closing field|
|Halo|#684333|Outer ring behind the final disk|
|White|#ffffff|Closing type and beam highlight|

Anton comes from assets/anton.ttf. Headlines use individually scaled glyphs and fitted widths. Prompts use italic Georgia with a serif fallback. Closing text uses bold Arial with a sans-serif fallback. The paper grid repeats every 63 px. Cutout shadows shift 4 px right and 7 px down. A fixed grain layer uses overlay blending at 14% opacity.

## Scene inventory

Artwork names refer to PNG files in assets. Slashes separate text fields in reading order. The dial and swipe include a fixed gauge and pointing hand respectively.

|Scene|Chapter|Sequence|Artwork|On-screen copy|
|---|---|---|---|---|
|1|1|Hook|face|muka makin / SEMBAB?|
|2|1|Dial|drop|dagu berlapis? / BUANG / AIR BERLEBIH|
|3|1|Swipe|belly|1. / PERUT BUNCIT? / selalu berangin?|
|4|1|Fold|scope|untuk usus / BAKTERIA BAIK|
|5|1|Recap|face|KULIT / DAH / KUSAM?|
|6|1|Closing|hand|BADAN / CEPAT LESU?|
|7|2|Hook|face|dalam badan / FLUSH TOKSIN|
|8|2|Dial|smile|korang nak / MOOD / STABIL?|
|9|2|Swipe|smile|2. / SHARP FOCUS / fokus korang|
|10|2|Fold|brain|pastikan badan / SERAP NUTRIEN|
|11|2|Recap|bottle|INFINITY / PROBIOTICS / PLUS|
|12|2|Closing|hand|DALAM / SATU BOTOL|
|13|3|Hook|bottle|gabungan / PROBIOTIK|
|14|3|Dial|jar|satu botol / DAN / PREBIOTIK|
|15|3|Swipe|jar|3. / MASALAH TADI / boleh dibantu|
|16|3|Fold|jar|tak perlu beli / BANYAK SUPLEMEN|
|17|3|Recap|bottle|FOKUS / YANG / INI|
|18|3|Closing|hand|DAH LEBIH / 600,000|
|19|4|Hook|bottle|lebih 600,000 / BOTOL TERJUAL|
|20|4|Dial|bottle|KKM dan Halal / TENGOK / REVIEW|
|21|4|Swipe|smile|4. / PUAS HATI / dan repeat order|
|22|4|Fold|hand|lalu dekat / FYP KORANG?|
|23|4|Recap|bottle|CUBA / SEMAK / HARGA|
|24|4|Closing|hand|KALAU MURAH / GRAB TERUS!|

## Layout at rest

Coordinates use source pixels from the top left. Dimensions describe image containers. Transparent margins and aspect fitting affect visible bounds.

|Sequence|Artwork and backing|Typography|
|---|---|---|
|Hook|435 × 441 centered at (360, 500). Disk centered at (360, 570), radius 262.|Prompt baseline 806. Title baseline 994, width 495.|
|Dial|Gauge group at (298, 423). Badge at (530, 519), rotated −10°.|Prompt, headline and accent baselines 705, 867 and 1016.|
|Swipe|432 × 578 image near (360, 727), rotated −9°. Hand enters from the right.|Number, title and caption baselines 551, 723 and 812.|
|Fold|382 × 435 image at (307, 464), rotated −6°. Disk centered at (360, 441).|Caption baseline 752. Title baseline 890, width 537.|
|Recap|Disk centered at (360, 534), radius 233. Check centers at x = 185, 360 and 535.|Three words share baseline 981.|
|Closing|Disk and halo centered at (358, 630). Pointer settles at (405, 770).|White lines at 585 and 663, fitted to widths up to 331 and 396.|

The Malay captions condense the supplied narration. Verify health, certification and sales claims before publication. The Markdown files describe the edit. Keep the project ZIP for the executable animation, fonts, images and audio.
