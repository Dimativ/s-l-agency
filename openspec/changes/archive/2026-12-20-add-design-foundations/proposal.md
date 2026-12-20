## Why

The website is still the create-next-app template. Every section of the home page needs the same fonts, type scale, colours and grid, so these come first, taken once from the Figma home page and recorded here.

## What Changes

- Load Space Grotesk, Inter, Newsreader and JetBrains Mono through `next/font/google`, replacing Geist.
- Add colour, type and layout tokens as CSS variables in `globals.css`, replacing the template's colours and its dark-mode switch.
- Add `sass` and `clsx`; add `src/assets/scssVariables` with breakpoints, `space()`, `fluid()` and the container mixin.
- Add a `Typography` component: all page copy goes through it.
- Add a development-only `/styleguide` page showing every variant and colour, for comparison with Figma.
- Replace the template home page with an empty `<main>`; remove its CSS module and unused SVGs.

## Capabilities

### New Capabilities

- `design-foundations`: fonts, colour and layout tokens, type scale and the Typography component.

### Modified Capabilities

None.

## Out of scope

- Home page sections, header, footer, buttons and animation. Each gets its own change.
- The Sanity client and queries.

## Impact

- `website/` only. New dependencies: `sass`, `clsx`.
- Sanity schema types: none new, none changed.
