# Whiteboard Health Motion Study

Original 9:16 HTML motion preview informed by an uploaded whiteboard explainer. No reference video, screenshot, soundtrack, or account watermark is stored in this repository. No MP4 output.

## Preview
Open `index.html` in a modern browser after downloading this folder, or run `python -m http.server 8000` in the folder and visit http://localhost:8000. Use play/pause, scrub, scene jumps, frame steps, playback speed, and loop. The preview is silent by design at this stage.

- [MOTION.md](MOTION.md) — native-frame cut audit, marker tracks, timing, curves, audio analysis, uncertainties.
- [DESIGN.md](DESIGN.md) — observed layout and color/type measurements, original illustration assets and typography.
- `source/timeline.js` — editable scene/data/layer coordinates and motion engine.
- `assets/` — original generated WebP sprites and Oswald Bold font (OFL included).
- `index.html` — HTML player.
- `source/build-preview.py` — builds a single self-contained offline preview file in the parent directory.
- `source/test-render.cjs` — optional Node Canvas timeline/transport test (requires `@napi-rs/canvas`). No video render.
- [VALIDATION.md](VALIDATION.md) — tested properties and browser limitations.

The exact picture cuts correspond to frames 151, 279 and 439 at 30 fps. Drawing windows are fitted estimates; new sprite motion and neutral labels are deliberate. This is an independent, offline HTML project using the OpenMotion reference-analysis method, not an authenticated OpenMotion Cloud workspace. Final render/export is deliberately withheld.
