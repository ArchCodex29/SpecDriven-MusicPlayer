# audio-playback Specification

## Purpose

Lets users play the tracks in a selected album or playlist and control playback from the browser.

## Requirements

### Requirement: Start playback from a selected collection
The client SHALL create an ordered playback queue from a selected album or playlist and open the player with its first track paused. Playback SHALL begin only after the user explicitly activates Play.

#### Scenario: Play album
- **WHEN** a user selects an album to play
- **THEN** the client loads its tracks in server-provided order and opens the first track in the paused state without starting audio

#### Scenario: Play playlist
- **WHEN** a user selects a playlist to play
- **THEN** the client loads its tracks in playlist order and opens the first track in the paused state without starting audio

#### Scenario: Start selected collection
- **WHEN** a user activates Play from the paused player
- **THEN** the client starts playback of the selected track

#### Scenario: Selected collection is empty
- **WHEN** a user selects an album or playlist with no playable tracks
- **THEN** the client explains that playback cannot start and does not enter the playing state

### Requirement: Control playback
The playing state SHALL provide play/pause, next, previous, stop, and volume controls for the active queue.

#### Scenario: Pause and resume
- **WHEN** a user activates Play or Pause
- **THEN** the active track pauses or resumes accordingly

#### Scenario: Skip tracks
- **WHEN** a user activates Next or Previous
- **THEN** playback moves to the corresponding track in the queue when one exists

#### Scenario: Stop playback
- **WHEN** a user activates Stop
- **THEN** playback stops and the client leaves the playing state

#### Scenario: Adjust volume
- **WHEN** a user changes the volume control
- **THEN** the active playback volume changes to the chosen level

#### Scenario: Track ends
- **WHEN** the active track finishes and another track follows in the queue
- **THEN** the client starts the next track

### Requirement: Report playback failures
The client SHALL report a playback or stream failure and allow the user to recover without silently presenting failed playback as successful.

#### Scenario: Stream fails
- **WHEN** the active track cannot be streamed or played
- **THEN** the client reports the failure and offers a way to retry or move to another track

### Requirement: Keep playback controls available while browsing
The client SHALL keep a compact player with transport controls available while the user navigates Home, Albums, or Playlists during active playback.

#### Scenario: Browse while music is playing
- **WHEN** a user navigates between Home and library views during playback
- **THEN** playback continues and the compact player remains available with transport controls

#### Scenario: Expand or minimize the player
- **WHEN** a user expands or minimizes the player
- **THEN** the primary transport controls remain in a predictable control area and playback continues

### Requirement: Adapt the expanded player to viewport orientation
The expanded player SHALL use the available viewport shape to lay out its transport controls, keeping them prominent and easy to reach.

#### Scenario: Expanded player in portrait
- **WHEN** the viewport is taller than it is wide and the player is expanded
- **THEN** the transport controls appear in a bottom-anchored control area

#### Scenario: Expanded player in landscape
- **WHEN** the viewport is wider than it is tall and the player is expanded
- **THEN** the primary transport controls span the available width and are vertically centered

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
