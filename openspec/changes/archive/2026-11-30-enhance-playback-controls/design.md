# Design

## Context

See `proposal.md` for motivation and `specs/audio-playback/spec.md` for the behavior contract. The queue retains server-ordered tracks and a separate playback order; the audio element follows the track at the current cursor position. Volume is initialized for each new queue, and the expanded and mini players are separate render paths.

## Goals / Non-Goals

**Goals:**
- Keep the server-provided collection order intact while supporting navigation through a shuffled order.
- Keep repeat and shuffle as independent queue settings.
- Reuse one browser audio pipeline for playback and visualization.
- Keep preferences local to this client.

**Non-Goals:**
- Change server APIs, collection ordering, or stream delivery.
- Add repeat-one behavior, user accounts for preferences, or new visualizer types.

## Decisions

### Keep the original queue and represent playback order separately

Retain the original track array and store a playback-order array of track indexes plus the current position in that order. With shuffle off, the order is the original sequence of indexes; enabling shuffle creates a permutation and keeps the playback cursor at its existing position, so the active track may change. Next, Previous, and the displayed queue follow the playback order. Turning shuffle off restores the original index sequence while retaining the cursor position, which may again select a different track. If repeat is enabled with shuffle, repeat the current shuffled order at its end rather than silently generating a new one.

This avoids mutating or losing the server order and makes the off/on behavior explicit. Shuffling a copied track array was considered, but separating order from data makes restoring the original sequence more reliable.

### Update the mini player without rerendering the library

When minimized playback state changes while the user is browsing, replace only the mini-player dock and keep the underlying library DOM mounted. Stopping minimized playback removes the dock without rebuilding the library view. Full-screen rendering remains appropriate for actual screen changes, including navigation and expanding or minimizing the player.

Use compact “Repeat” and “Shuffle” labels in the mini player. Keep their pressed state accessible through `aria-pressed` and distinguish on/off with background and border colors.

### Keep repeat state independent

Store repeat mode separately from shuffle state. Default to playing once, preserving current behavior. At the end of the order, either mark playback ended or wrap to its first entry based on repeat mode. A repeat change does not rebuild the order or change the active track.

### Persist volume with the existing client-side preference storage

Add a namespaced volume preference alongside the server URL preference. Load and validate it when creating a queue, falling back to the existing `0.8` default if absent or invalid; save each accepted volume adjustment. Do not store credentials or server-specific volume values.

### Attach visualization to the existing audio element

Use one Web Audio API analysis path for the existing media element, drawing Wave or Bars into the active player's visualization surface. In the mini player, the visualization fills the flexible space between track information and controls, uses the dock's darker background, and has no border. In the expanded player, keep the style selector independent from a toggle for its large dismissible overlay; closing the overlay does not change the style shown in the mini player. Off stops visualizer drawing. Reuse the same analysis path when the UI switches between expanded and mini-player views; do not create a second stream request or media element. If analysis is unsupported or cannot provide usable audio data, omit the visualization without turning that condition into a playback error.

An analyser connected to a media element requires a CORS-authorized audio source for remote streams. Keep visualization best-effort and ensure failures in visualization setup do not prevent normal playback.

## Risks / Trade-offs

- [Enabling shuffle could move the playback cursor] -> Keep the cursor position fixed while randomizing every entry, including the track at that position.
- [Browser or server CORS behavior can make remote audio data unavailable to an analyser] -> Treat visualization as optional and keep the player controls and playback error handling separate.
- [Malformed stored volume could produce an invalid audio value] -> Validate the saved value against the browser's 0-to-1 range and use the existing default when invalid.

## Migration Plan

No server or data migration is required. Existing users without a saved volume preference continue at `0.8`. Rollback consists of removing the client-side controls and preference reads; existing server data and playback requests remain unchanged.
