## ADDED Requirements

### Requirement: Editable sections

The home page SHALL render the works, services, process, testimonials, FAQ and contact blocks from Sanity in the order the editor set, leaving out empty optional parts.

#### Scenario: Missing text

- **WHEN** a process step has no description
- **THEN** its number and title show and no empty element is rendered

### Requirement: Process steps

The visitor SHALL be able to open any process step by pointer or keyboard.

#### Scenario: Keyboard

- **WHEN** a step is focused and Enter is pressed
- **THEN** that step expands and the others collapse

### Requirement: Mail forms

The contact and newsletter forms SHALL open the mail client with the entered values and SHALL NOT claim that anything was sent.

#### Scenario: Submit

- **WHEN** a valid form is submitted
- **THEN** a `mailto:` address with the values opens

### Requirement: Counting figures

Figures in the works and testimonials blocks SHALL count up from zero when first scrolled into view.

#### Scenario: Reduced motion

- **WHEN** the visitor prefers reduced motion
- **THEN** the final value shows at once

### Requirement: Drawn accent

The letters of the accent word «ships.» SHALL be drawn all at once, each from its middle, when the page loads, and SHALL then stay as ordinary text. Another word shows at once.

#### Scenario: Reduced motion

- **WHEN** the visitor prefers reduced motion
- **THEN** the word shows at once

### Requirement: Project hover

A hovered or focused project card SHALL enlarge its picture and flip the letters of its category and title one after another; the link to all projects SHALL flip its letters and turn fully white.

#### Scenario: Screen reader

- **WHEN** a title is read out
- **THEN** it is read as whole words

### Requirement: Services cursor

Over a service that has an address the mouse cursor SHALL be a round label that trails the pointer, dark on white rows and white on dark rows.

#### Scenario: Touch screen

- **WHEN** the section is used by touch or keyboard
- **THEN** no round label appears

### Requirement: Social links cursor

Over a social link the mouse cursor SHALL be the same round label, white, with the name of that network.

#### Scenario: Next link

- **WHEN** the pointer moves from LinkedIn to Behance
- **THEN** the label changes to Behance without the circle disappearing

### Requirement: Stacking services

While the page scrolls, each service SHALL stick under the header and be covered by the next one, with its title left visible, and the stack SHALL leave the screen as one.

#### Scenario: Low screen

- **WHEN** the window is lower than 660px or the visitor prefers reduced motion
- **THEN** the services scroll as a plain list

### Requirement: Smooth wheel

The page SHALL ease into place after each turn of the mouse wheel.

#### Scenario: Reduced motion

- **WHEN** the visitor prefers reduced motion
- **THEN** the wheel scrolls natively

### Requirement: Rising headings

The letters of the page and section headings SHALL rise one after another from behind the lower edge of their word, on load for the first screen and on first view for the sections.

#### Scenario: Reduced motion or no scripts

- **WHEN** the visitor prefers reduced motion or scripts are off
- **THEN** the headings show at once

#### Scenario: Screen reader

- **WHEN** a heading is read out
- **THEN** it is read as one phrase
