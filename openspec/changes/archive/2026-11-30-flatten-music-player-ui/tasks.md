# Tasks

## 1. Viewport and Library Presentation

- [x] 1.1 Update the base layout and screen shells to use available viewport width and height with responsive scrolling; verify the app remains readable at narrow panel width and short viewport height.
- [x] 1.2 Flatten Home and collection surfaces, add simple row separators, and make Albums and Playlists taller primary actions; verify visual hierarchy, artwork/text alignment, and keyboard focus states in the browser.

## 2. Playback Layout and Verification

- [x] 2.1 Restyle the compact player as a bottom-anchored dock and reserve browse-content space above it; verify the last list items remain reachable while playback is active at narrow and wide viewport widths.
- [x] 2.2 Adapt the expanded player to use the viewport while keeping transport and volume controls reachable and queue details scrollable; verify portrait, landscape, and short-height layouts.
- [x] 2.3 Run `npm test` and `npm run build`, then verify Home, Albums, Playlists, expand/minimize, and playback navigation still behave as before.