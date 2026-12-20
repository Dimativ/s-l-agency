## 1. Setup (website)

- [x] 1.1 Add `sass` and `clsx`
- [x] 1.2 Add `.scss` files to the root Prettier script and lint-staged config
- [x] 1.3 Remove the template page, its CSS module and unused SVGs; leave an empty `<main>`

## 2. Tokens (website)

- [x] 2.1 Load the four fonts in `layout.tsx` and replace the template metadata
- [x] 2.2 Write the colour, type and layout tokens in `globals.css`
- [x] 2.3 Add `src/assets/scssVariables`: breakpoints, `space()`, `fluid()`, `container`, media mixins

## 3. Typography (website)

- [x] 3.1 Add `components/typography` with all variants, `as` and `color`
- [x] 3.2 Add `components/accent`
- [x] 3.3 Add the development-only `/styleguide` page

## 4. Studio

No studio tasks: no schema changes.

## 5. Verification

- [x] 5.1 `npm run lint` at the root, `tsc --noEmit` and `next build` in website
- [x] 5.2 Compare computed styles on `/styleguide` with the type scale at 1440px and 390px
