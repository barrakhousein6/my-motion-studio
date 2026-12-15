# Infinity Probiotics · Kolaj

Extract the ZIP before opening index.html in Chrome. Press Play for the original Malay recording. A one-second poster is displayed before playback. Space toggles playback, arrows move one second and Shift + arrow moves one 60 Hz sample. A hosted browser preview uses index.html#play.

## Editing

- copy.js contains four chapters. Each has seven times in seconds, six sets of Malay copy and the image keys. The final time of a chapter must equal the start of the next one.
- motion.js draws named SVG layers, each with its own transform. The marks array maps reference sample numbers to chapter times. Edit hook, dial, message, swipe, fold, recap or closing to change a motion. The timeline rebuilds the SVG on every seek. Make edits in source.
- style.css defines the palette, local Anton face and layout. The italic serif comes from the browser.
- assets contains the unaltered MP3, independently replaceable transparent cutouts, local GSAP and Anton with its OFL license. The product is cropped from the existing Infinity Probiotics shot0.jpg. Other photographic stickers are generated illustrations.
- player.js registers a paused GSAP timeline as window.__timelines.main with 24 labels. The composition root in index.html declares 720 × 1280, 60 fps and 3665 frames. Load without #play in a hosted editor. Wait for window.ready, then seek with window.__timelines.main.time(seconds,false). Audio is on its own track. The local player uses the audio clock. Browser-tested, not imported into OpenMotion Cloud Studio.

## Timing and review

The original picture lasts 14.933 seconds. The uploaded recording runs 61.074 seconds. The first chapter preserves the six original section boundaries. Further chapters start at 14.933, 30.290 and 46.090 seconds. Their lengths follow speech cues from the existing project with a byte-identical recording. Short paper wipes return from charcoal to cream. Copy is condensed and sometimes anticipates the next phrase. The recording is neither cut nor sped up.

The separate comparison sheet pairs the source on the left with the composition on the right at 21 times in the first chapter. These are samples on a common 60 Hz grid. The source has 895 encoded frames over 14.933 seconds. Sampling does not imply a one-to-one correspondence with encoded frame numbers.

The orange ring, falling cutout, pan, letter stagger, push, clipped beam, checks and closing reveal follow the study. The artwork, letter widths, paper tears and shadows differ. A rolling word accent replaces the temperature digits. The sound is the supplied narration alone.

Health, sales and certification statements originate in the supplied script and narration. Verify substantiation, including KKM and Halal status, before publication.

## Visual editor

Open editor.html to edit the storyboard. Click a scene to see its settled pose. Adjust its text, artwork or end time. Moving a boundary changes where the next scene starts. The final end stays locked to the narration. Colors apply across the project. Browser drafts stay on the current device. Download ZIP to save your edited project with updated copy.js and style.css. Extract it and open editor.html to continue editing or index.html for playback. Voice recordings do not change when you edit captions. The editor uses fflate under the included license.

## Layer controls

Choose a chapter or click one of the 24 segments above the scrubber. Select a visible element on the artwork, or use Selected layer for hidden elements. Drag on the canvas to position a layer. Use + Text or + Photo to add an overlay. A photo layer initially uses the bottle. Choose a built-in cutout or upload a PNG, JPEG, WebP or AVIF. Images fit their containers and are converted to WebP at up to 1800 px on the long side.

Text layers support custom WOFF, WOFF2, TTF and OTF files under 10 MB. Use fonts you can redistribute. Apply font to all copies the family, style and weight. Text retains the composition's fitted width. Some typefaces lack particular styles.

Timing controls move shared scene boundaries, set easing and play an isolated scene. In and Out limit a layer to a window inside its native animation. Time is measured from the scene start. Zero preserves the native boundary. The voice track and total running time remain fixed.

Browser storage keeps edits and uploaded media on this device. Download ZIP includes the referenced media in media.js, the updated copy, palette, timing and both Markdown files. Reopen the extracted editor.html to keep editing. The original repository and your private downloads are separate.
