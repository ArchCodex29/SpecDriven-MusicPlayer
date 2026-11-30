# Design

## Context

See proposal.md for motivation. The current layout centers a padded shell within `body`, limits `#app` and `.app-shell` dimensions, and styles collection rows and the compact player as rounded bordered surfaces. The app already has orientation-specific expanded-player layouts and reserves bottom space when the compact player is present.

## Goals / Non-Goals

**Goals:**
- Make the viewport the app canvas while preserving readable content in narrow browser panels and on mobile.
- Establish hierarchy through spacing, typography, surface tone, and dividers rather than nested rounded cards.
- Keep browsing content reachable with the compact player visible and keep primary expanded-player controls accessible.

**Non-Goals:**
- Change screen state, navigation actions, queue behavior, or playback controls.
- Introduce a UI framework, a theme selector, or a new color palette.
- Redesign album artwork, authentication behavior, or server configuration.

## Decisions

### Use an edge-to-edge application shell

Remove the page-level centering and decorative outer padding so the app shell can occupy the available viewport width and height. Keep scrolling on the relevant content region rather than the document where fixed player controls need stable placement. Use responsive constraints only where they protect readability; narrow extension panels must reflow instead of forcing a wide layout.

An unchanged centered card would preserve the largest source of wasted space. Removing all responsive limits without regard to narrow panels could instead cause overflow, so viewport filling and responsive reflow are treated together.

### Use flat surfaces and dividers for hierarchy

Retain the existing semantic color tokens and establish hierarchy with surface colors, spacing, text weight, and thin separators. Remove decorative rounded borders from major shells, list entries, and the compact dock; preserve clear focus indicators and distinct disabled and error states.

This gives the requested squared-off appearance without introducing a strict Material component system or a new dependency. A new palette or framework is unnecessary for this styling change.

### Give primary Home actions more height

Make Albums and Playlists full-width primary actions with taller touch targets than Change library and Sign out. Keep secondary actions and transport controls at their current practical scale so the Home screen remains scannable and the player does not become oversized.

Applying the larger size to every button would consume too much vertical space, especially in short viewports. Restricting it to the two main Home choices gives them emphasis while preserving density elsewhere.

### Anchor playback controls without covering content

Present the compact player as a bottom-anchored, low-profile dock rather than a floating card. Keep its track summary and transport controls legible, reflowing them at narrow widths. Reserve scrollable content space above the dock. In the expanded player, let track and queue information use the remaining space and scroll independently while the primary control area stays reachable.

The current floating, width-capped card and page-level bottom padding compete with the edge-to-edge layout. Keeping a distinct control area preserves the existing playback contract while making the dock feel integrated with the app surface.

## Risks / Trade-offs

- Taller Home actions reduce the visible list height on short viewports -> apply the larger target only to the two primary choices and retain scrolling.
- A fixed dock can obscure content if viewport space is not reserved -> keep explicit bottom clearance and verify scrolling with playback active.
- Denser surfaces can weaken control boundaries -> retain focus outlines, disabled/error treatments, and visible separators.
- Wide layouts can create overly long text lines -> use responsive content constraints without reintroducing a padded outer card.

## Migration Plan

No data or deployment migration is required. The change is reversible through the stylesheet and any presentation-only markup updates.