# Spec Delta

## ADDED Requirements

### Requirement: Keep the compact player dock from obscuring browsing content
The client SHALL keep the compact playback dock within the available viewport and preserve access to browsing content while playback controls remain available.

#### Scenario: Browse while the compact player is visible
- **WHEN** a user browses Home, Albums, or Playlists while the compact player is visible
- **THEN** the dock remains available at the bottom of the viewport and the browsing content can still be reached without being covered by it

### Requirement: Use the available viewport in the expanded player
The expanded player SHALL use the available viewport width and height, keeping transport and volume controls reachable while allowing secondary queue content to scroll when space is limited.

#### Scenario: Open the expanded player in a constrained viewport
- **WHEN** a user expands the player in a narrow or short viewport
- **THEN** the player uses the available space, keeps its primary controls reachable, and allows queue details to scroll as needed