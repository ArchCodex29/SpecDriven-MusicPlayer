# Proposal

## Why

Playback currently always follows the collection's original order, stops at the end, and resets volume for each new collection. Users also have no visual feedback beyond the track controls. These additions make everyday playback more flexible while keeping playback and preferences client-side.

## What Changes

- Add independent repeat and shuffle controls: repeat switches between playing the collection once and looping it; shuffle randomizes every track while keeping the playback cursor at its current position, and disabling shuffle restores the original order at that position.
- Remember the user's volume between collections.
- Add selectable Off, Wave, and Bars visualizer effects in both expanded and mini-player views. In the mini player, show the selected effect between track information and transport controls; in the expanded player, provide a separate toggle for its large overlay.
- Keep mini-player state changes local to the dock so browsing content is not refreshed during playback controls.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `audio-playback`: Specify repeat and shuffle behavior, persistent client-side volume, and visualizer controls in both player presentations.

## Impact

- Playback queue state and controls in `src/playback-state.ts` and `src/main.ts`.
- Client-side preference persistence in `src/storage.ts`.
- Player presentation, minimized control states, incremental mini-player updates, and responsive styling in `src/main.ts` and `src/style.css`.
- Browser audio visualization may depend on the music server allowing cross-origin audio access; playback should remain usable when visualization is unavailable.
