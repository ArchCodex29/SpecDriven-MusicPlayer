# Proposal

## Why

The current interface places its screens inside a centered, padded, rounded shell, leaving avoidable unused space in browser and mobile viewports. A flatter, denser presentation with clearer primary actions will make the player feel more direct and use available height better without changing how users navigate or control playback.

## What Changes

- Use more of the available viewport width and height, reducing outer and interior whitespace while keeping content usable in narrow browser panels and on mobile.
- Replace rounded, individually framed surfaces with mostly squared-off, flatter surfaces and simple separators.
- Make the primary Home actions for Albums and Playlists larger and taller than secondary actions.
- Preserve the existing Home, Albums, Playlists, and player navigation flow, including playback controls while browsing.
- Keep the current color palette and avoid adding a theme selector or UI framework.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `library-browsing`: Define the denser, squared-off library presentation and taller primary Home actions without changing navigation behavior.
- `audio-playback`: Ensure the persistent playback dock remains usable and does not obscure content in the expanded viewport layout.

## Impact

- Primarily affects responsive layout and component styling in `src/style.css`.
- May require small markup adjustments in `src/main.ts` to support the visual hierarchy, while preserving state and actions.
- No API, dependency, authentication, or playback-state changes are intended.