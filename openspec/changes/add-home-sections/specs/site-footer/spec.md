## ADDED Requirements

### Requirement: Footer

Every page SHALL end with the social links, the link columns and the wordmark from the `footer` document.

#### Scenario: No footer document

- **WHEN** the document does not exist
- **THEN** the page renders without a footer

### Requirement: Footer navigation hover

A hovered or focused footer link SHALL slide its letters the way the header navigation does.

#### Scenario: Reduced motion

- **WHEN** the visitor prefers reduced motion
- **THEN** the letters stay still
