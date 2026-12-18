# Preview validation

Performed in the execution workspace, without rendering an MP4.

- PASS: JS syntax (`node --check source/timeline.js`).
- PASS: @napi-rs/canvas loaded both generated transparent WebP assets and local Oswald font. The same timeline source rendered still QA frames at 0,30,100,150,151,180,278,279,332,438,439,470,525; not a final video.
- PASS: visual inspection of contact sheet; readable labels, complete independent illustration subjects, marker foreground visibility, persistent ink, CTA hold, and cuts at the intended frames. Hand intentionally extends beyond board edge (clip).
- PASS: timeline assertions for adjacent cut frames 150/151, 278/279, 438/439; exact duration 526/30.
- PASS (DOM shim): scene jumps, play/pause advancing time, frame step both directions, scrub, restart.
- PASS: standalone offline preview built as one HTML file containing original WebP image data, font, code and license; source project remains editable with external assets.
- NOT VERIFIED: actual end-user browser rendering and responsive UI in Chromium (local executable unavailable). The rendered animation canvas and transport logic were checked with Node Canvas and a DOM shim instead.
- NOT VERIFIED: original source animation curves, physical camera settings, exact audio transcription and beat mapping; these are not available in flattened picture and audio was analyzed by waveform only.
- NOT EXPORTED: native OpenMotion project, MP4, audio, or final rendered video.
