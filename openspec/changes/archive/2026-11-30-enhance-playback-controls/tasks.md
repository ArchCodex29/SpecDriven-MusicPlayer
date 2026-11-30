# Tasks

## 1. Playback order and repeat behavior

- [x] 1.1 Extend playback state to track repeat mode and a separate playback order; randomize every track, including the track at the cursor, while keeping the cursor position fixed when enabling shuffle and restoring original order, with focused playback-state tests.
- [x] 1.2 Update track-end and previous/next navigation to follow the active order and repeat setting; verify queue boundaries and shuffled-loop behavior with playback-state tests.

## 2. Remember volume

- [x] 2.1 Add validated client-side volume preference load/save helpers and verify valid, missing, and invalid stored values with storage tests.
- [x] 2.2 Initialize each new playback queue from the saved volume and persist user adjustments; verify volume remains consistent across collections with focused tests.

## 3. Visualizer audio analysis

- [x] 3.1 Add a best-effort analyser for the existing audio element that supports Off, Wave, and Bars without changing playback failure handling; verify unsupported analysis does not report a playback failure.
- [x] 3.2 Render and stop visualizer frames with player lifecycle changes; verify Off and player teardown stop drawing and do not leave animation work running.

## 4. Player controls and documentation

- [x] 4.1 Add compact mini-player Repeat and Shuffle controls with accessible colored states, keep the library view mounted during mini-player-only updates, and implement the borderless mini visualizer with independent expanded style selection and overlay controls; verify the mini-player behavior and both layouts with focused UI tests.
- [x] 4.2 Update the README's player usage and remembered-data descriptions for the new controls and preferences; verify the documentation matches the playback spec.
- [x] 4.3 Run `npm test` and `npm run build` after the latest mini-player rendering changes and verify the full suite and production build pass.
