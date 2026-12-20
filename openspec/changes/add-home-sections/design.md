## Context

Figma `AG6e07toaSIwOXdHLwZKi5`, desktop `17:458`, mobile `142:2`. All blocks live in `homePage.blocks`, cache tag `homePage`; the footer is the `footer` document, tag `footer`.

## Decisions

- Works: desktop grid of one large card, two wide and three small; one column on mobile. A card with several images gets the square switcher from the design. `light` / `dark` sets the text colour.
- Process: a horizontally scrolling track; the chosen step expands. It can be dragged with a mouse, and every step is a button for the keyboard.
- Testimonials: grid on desktop, swipeable pages with square indicators on mobile.
- FAQ: an accordion with animated height and a plus that turns into a minus, as on the karasiuk site. The first answer starts open; a question without an answer cannot be opened.
- `#work` and `#contact` anchors serve the hero and header buttons.
- Forms use `mailto:` to `siteSettings.contactEmail`; without it the send buttons are disabled.

- The header slides away on scroll down and returns on scroll up; it stays at the top of the page, with the menu open and under keyboard focus.

## Not taken from the mockup

- The quote signed "Steve Jobs, CEO, Apple": a made-up endorsement from a real person. The seed has a placeholder name.
- "User conversion rare" is read as "rate".
- Texts of steps 2–4 are missing in the mockup and stay empty. FAQ answers 2–5 were written for the site and need the owner's check.
