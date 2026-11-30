# Spec Delta

## ADDED Requirements

### Requirement: Control repeat playback independently from shuffle
The client SHALL let users choose whether a collection plays once or repeats, independently of whether its tracks are shuffled. The default repeat mode SHALL play the collection once.

#### Scenario: Play collection once
- **WHEN** repeat is off and the final track in the playback order ends
- **THEN** playback ends without restarting the collection

#### Scenario: Repeat collection
- **WHEN** repeat is on and the final track in the playback order ends
- **THEN** playback continues from the first track in that playback order

#### Scenario: Change repeat mode
- **WHEN** a user changes the repeat control
- **THEN** the repeat setting changes without changing the current track or shuffle setting

### Requirement: Shuffle and restore the playback order
The client SHALL let users shuffle the collection independently of repeat mode. A shuffled order SHALL contain every queued track exactly once, and disabling shuffle SHALL restore the collection's original order.

#### Scenario: Enable shuffle
- **WHEN** a user enables shuffle
- **THEN** the client randomizes every queued track and keeps the playback cursor at its current position, playing whichever track is now at that position

#### Scenario: Navigate a shuffled order
- **WHEN** a user activates Next or Previous while shuffle is enabled
- **THEN** playback moves to the adjacent track in the shuffled order

#### Scenario: Disable shuffle
- **WHEN** a user disables shuffle
- **THEN** the client restores the original collection order while keeping the playback cursor at its current position

#### Scenario: Toggle shuffle while repeat is enabled
- **WHEN** a user changes shuffle while repeat is enabled
- **THEN** the shuffle order changes independently and repeat remains enabled

### Requirement: Show compact repeat and shuffle state in the mini player
The mini player SHALL label its repeat and shuffle controls simply “Repeat” and “Shuffle”. Each control SHALL expose its on/off state accessibly and use distinct background and border colors for the two states.

#### Scenario: Show repeat and shuffle states
- **WHEN** a user views the mini player
- **THEN** the controls show only “Repeat” and “Shuffle”, with accessible pressed states and distinct on/off styling

### Requirement: Preserve the library view during mini-player updates
While the mini player is displayed over a library view, playback state changes SHALL update the mini player without refreshing or recreating the underlying library content or artwork. Stopping minimized playback SHALL remove only the mini player.

#### Scenario: Change playback from the mini player
- **WHEN** a user changes playback, repeat, or shuffle while browsing with the mini player visible
- **THEN** the player reflects the change while the library content and artwork remain undisturbed

#### Scenario: Stop minimized playback
- **WHEN** a user stops playback from the mini player
- **THEN** the mini player is removed and the current library view remains undisturbed

### Requirement: Remember the selected playback volume
The client SHALL remember the user's volume setting between playback collections on the same client.

#### Scenario: Start another collection
- **WHEN** a user starts a collection after changing the volume
- **THEN** the new collection starts at the previously selected volume

#### Scenario: No saved volume exists
- **WHEN** a user starts playback without a previously saved volume
- **THEN** playback starts at the default volume of 0.8

### Requirement: Offer visualizer effects in both player views
The client SHALL let users choose Off, Wave, or Bars visualizer effects in the expanded player, and display the selected effect in both expanded and mini-player views while playback is active. The mini player SHALL display the selected effect between the track information and playback controls without a visualizer selector; its canvas SHALL have no border and SHALL blend into the darker mini-player background. In the expanded player, selecting the effect and showing its large overlay SHALL be independent controls.

#### Scenario: Show a selected visualizer
- **WHEN** a user selects Wave or Bars while playback is active
- **THEN** the selected effect is displayed in the mini player, and is displayed in the expanded player only when its overlay is open

#### Scenario: Show the expanded overlay
- **WHEN** a user opens the expanded visualizer overlay with Wave or Bars selected
- **THEN** the selected effect is displayed in the overlay without changing the mini-player visualizer selection

#### Scenario: Turn the visualizer off
- **WHEN** a user selects Off
- **THEN** visualizer rendering stops in both player views without interrupting playback

#### Scenario: Close the expanded visualizer
- **WHEN** a user closes the expanded visualizer
- **THEN** the overlay closes while the selected effect remains unchanged for the mini player

#### Scenario: Audio visualization is unavailable
- **WHEN** the browser cannot provide audio data for visualization
- **THEN** the client does not display a visualizer and does not report visualization unavailability as a playback failure
