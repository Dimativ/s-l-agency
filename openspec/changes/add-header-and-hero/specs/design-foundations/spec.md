## MODIFIED Requirements

### Requirement: Self-hosted fonts

The website SHALL serve Space Grotesk, Inter and Newsreader from its own origin.

#### Scenario: Page load

- **WHEN** a page loads
- **THEN** no request goes to a Google Fonts domain

## ADDED Requirements

### Requirement: Heading fits small phones

The `h1` variant SHALL shrink below 390px so that the hero heading does not overflow at 320px.

#### Scenario: Small phone

- **WHEN** the home page is shown at 320px
- **THEN** it does not scroll sideways and no word of the heading is broken
