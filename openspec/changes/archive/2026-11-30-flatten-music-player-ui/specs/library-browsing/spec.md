# Spec Delta

## ADDED Requirements

### Requirement: Use available space in Home and library views
The client SHALL use the available viewport width and height for Home and library screens, avoiding unnecessary outer margins and excessive blank space while keeping content readable in narrow viewports.

#### Scenario: Display a Home or library view
- **WHEN** a user opens Home, Albums, or Playlists
- **THEN** the screen uses the available viewport for its content instead of presenting it inside a padded, centered card

### Requirement: Emphasize primary Home actions
The Home view SHALL present Albums and Playlists as prominent, full-width actions with taller touch targets than secondary actions.

#### Scenario: Choose a library view from Home
- **WHEN** a user opens Home
- **THEN** Albums and Playlists are visually prominent and have taller touch targets than actions such as Change library or Sign out

### Requirement: Present library entries with flat surfaces
The client SHALL present library entries with mostly squared-off, unframed surfaces and simple separators rather than rounded individual cards.

#### Scenario: Browse a collection list
- **WHEN** albums or playlists are displayed
- **THEN** entries are presented as readable rows separated by simple dividers, with existing titles, artists, and available artwork retained