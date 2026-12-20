## ADDED Requirements

### Requirement: Hero

The hero SHALL show the heading as the page's only `h1`, with its last word set as a serif accent on pink, followed by the lead, two links and the showreel.

#### Scenario: Screen reader

- **WHEN** the heading is read out
- **THEN** it is one phrase, "Design that sells. Code that ships."

### Requirement: Showreel

The showreel SHALL play only when asked, with controls for playing and sound, and SHALL show its progress.

#### Scenario: No video uploaded

- **WHEN** the showreel has a poster and no video
- **THEN** the poster and caption show without controls

### Requirement: Marquee

The marquee SHALL scroll its items without a visible seam and be read out once.

#### Scenario: Reduced motion

- **WHEN** the visitor prefers reduced motion
- **THEN** the marquee does not move
