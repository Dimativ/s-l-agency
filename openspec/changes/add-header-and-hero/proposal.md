## Why

The home page is empty. The header and the first screen come first because they meet in the layout, and they need the path from Sanity to the page that every later section will use.

## What Changes

- Fetch Sanity content on the server through a cached, tagged `sanityFetch`; a signed webhook at `/api/revalidate/` expires the tags.
- Add the site header with its menu panel for narrow screens.
- Add the hero block (heading, lead, links, showreel) and the marquee block.
- Add page metadata from the `seo` field, and Sanity TypeGen.
- Add a one-off seed script with the texts and poster from Figma. It never overwrites a document.

## Capabilities

### New Capabilities

- `content-delivery`: cached Sanity fetching and webhook revalidation.
- `site-header`: header and menu panel.
- `home-hero`: hero and marquee.

### Modified Capabilities

- `design-foundations`: JetBrains Mono is dropped; the `h1` size shrinks below 390px; a `menu` variant is added.

## Sanity schema types

- New: `headerRating`, `showreel`, `marqueeBlock`.
- Changed: `header` (items are plain links, `rating` added), `homeHeroBlock` (rebuilt for this design), `siteSettings` (`logo` is optional: the site's logo is text).
- Removed: `headerNavItem` (the design has no dropdowns).

## Out of scope

- Footer, the other home sections, and the pages the menu links to: those links lead to a 404 until the pages exist.
- Draft previews and live editing.
- The showreel video itself: it is uploaded in the Studio.
- Scroll animation.
