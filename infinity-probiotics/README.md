# Infinity Probiotics

Open index.html locally in Chrome and click to play or pause. Space toggles playback. Arrow keys move one second. Shift and an arrow move one frame. Home returns to the start. When using a local web server, open index.html#play for playback.

The Studio entry is index.html without a fragment. The main GSAP timeline uses seconds. It contains 37 scene labels and a 1080 × 1920 canvas. All text and illustrations are editable in source. Canvas elements are drawn together on one visual track. The audio is a separate track.

- cues.js contains spoken cue timings, scene styles, illustration keys and text.
- motion.js controls camera movement, typography, palette and transition curves.
- art.js draws the illustrations. Product photos come from the supplied clips.
- style.css sets the preview layout and Inter fonts. Both fonts are static instances of Inter, licensed under OFL.txt.
- player.js handles GSAP and local playback. voice.mp3 is the original narration.
- render.cjs and export.sh reproduce the MP4 with Node, Bash and FFmpeg. Run npm install and then bash export.sh from the extracted project. No installation is needed for the browser preview.

The timebase is 60 fps. The 3,665-frame edit follows the full recording. The first shot of each new phrase is timed by ear. The onscreen wording is condensed. Confirm advertising claims against current documentation before publication.
