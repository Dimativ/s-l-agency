## ADDED Requirements

### Requirement: Header content

The header SHALL show the organisation name, the review rating, the navigation links and the call-to-action from Sanity.

#### Scenario: Wide screen

- **WHEN** the page is wider than 1100px
- **THEN** all links are visible and there is no menu button

### Requirement: Menu on narrow screens

At 1100px and below the header SHALL replace the links with a button that opens a menu panel.

#### Scenario: Open and close

- **WHEN** the visitor opens the menu and presses Escape
- **THEN** the panel closes and focus is on the menu button

#### Scenario: Page behind the menu

- **WHEN** the menu is open
- **THEN** the page behind it does not scroll

### Requirement: Navigation hover

A hovered or focused navigation link SHALL slide its letters up one after another while copies of them come in from below.

#### Scenario: Reduced motion

- **WHEN** the visitor prefers reduced motion
- **THEN** the letters stay still

### Requirement: Menu drawer

The menu panel SHALL slide out from under the header while the page behind it darkens, and SHALL slide back when closed.

#### Scenario: Reduced motion

- **WHEN** the visitor prefers reduced motion
- **THEN** the panel opens and closes at once
