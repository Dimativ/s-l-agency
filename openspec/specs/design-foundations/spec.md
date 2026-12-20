# design-foundations Specification

## Purpose
TBD - created by archiving change add-design-foundations. Update Purpose after archive.

## Requirements

### Requirement: Design tokens

The website SHALL define its colours, fluid type sizes and layout spacing as CSS variables in `globals.css`, and SCSS modules SHALL use them instead of literal colour values.

#### Scenario: Visitor prefers a dark colour scheme

- **WHEN** the visitor's system is set to dark mode
- **THEN** the page colours are the same as in light mode

### Requirement: Self-hosted fonts

The website SHALL serve Space Grotesk, Inter, Newsreader and JetBrains Mono from its own origin.

#### Scenario: Page load

- **WHEN** a page loads
- **THEN** no request goes to a Google Fonts domain

### Requirement: Type scale

The Typography component SHALL render each variant with the values in the design's type scale at 1440px and 390px wide, and fluid sizes SHALL change continuously between those widths.

#### Scenario: Desktop heading

- **WHEN** an `h2` variant is shown at 1440px
- **THEN** it is Space Grotesk 700, 64px, uppercase

#### Scenario: Mobile heading

- **WHEN** an `h2` variant is shown at 390px
- **THEN** its size is 32px

### Requirement: Semantic element independent of look

The Typography component SHALL let the caller choose the HTML element separately from the variant.

#### Scenario: Element override

- **WHEN** `variant="h4"` is used with `as="h3"`
- **THEN** an `h3` element is rendered with the `h4` look

### Requirement: Serif accent in headings

The Accent component SHALL render its text in Newsreader italic, without uppercase, at the size of the heading around it.

#### Scenario: Accent in a section heading

- **WHEN** "best" is wrapped in Accent inside an `h2` variant
- **THEN** it is lowercase serif italic at the heading's size

### Requirement: Style guide page

The website SHALL show every variant and colour at `/styleguide` in development only.

#### Scenario: Production

- **WHEN** `/styleguide` is opened on a production build
- **THEN** the response is the not-found page
