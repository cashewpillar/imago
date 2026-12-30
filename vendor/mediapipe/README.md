# MediaPipe (vendored)

Pose model and runtime for the camera rep counter in `exercises.html`. Loaded lazily, only when camera mode opens. Nothing is fetched from a third party at runtime.

## Pinned versions

- `@mediapipe/tasks-vision` 0.10.21 (Apache-2.0)
- `pose_landmarker_lite.task` float16, version 1

## Files and sources

| File | Source |
|---|---|
| `vision_bundle.mjs` | https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/vision_bundle.mjs |
| `wasm/vision_wasm_internal.js` | https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/wasm/vision_wasm_internal.js |
| `wasm/vision_wasm_internal.wasm` | https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/wasm/vision_wasm_internal.wasm |
| `package.json` | https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/package.json |
| `pose_landmarker_lite.task` | https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task |

## SHA-256

```
40f4123dfcd75cfa58add046919cc6f52fde66f009ff582997c09ba54c6ba27c  vision_bundle.mjs
4a97e2520ba506c680ecd6ba6acfb146888afa0e2746d57f205352bc6ebb82eb  wasm/vision_wasm_internal.js
f00ec4731faa23b3e714d00e88d4d10e2df5c0a427d3a2b4ae6e3526fdd14ef7  wasm/vision_wasm_internal.wasm
59929e1d1ee95287735ddd833b19cf4ac46d29bc7afddbbf6753c459690d574a  pose_landmarker_lite.task
```

## Not included

- `wasm/vision_wasm_nosimd_internal.*` (9.4 MB fallback for browsers without WASM SIMD, i.e. before Safari 16.4 / Chrome 91). Add them from the same URL base if an old device needs it.

## Upgrading

Download the new files, update the version, URLs and hashes here, and bump the `vendor-v` cache name in `sw.js`.
