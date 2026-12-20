## Why

The home page ends after the marquee. The rest of the Figma page is needed so it can be reviewed and edited as a whole.

## What Changes

- Add blocks: selected works, services, process, testimonials, FAQ, contact.
- Add the site footer: social rows, link columns and the giant wordmark.
- The hero's marquee no longer stops on hover (user request).
- Add a seed script that appends the new blocks to the home page without touching existing ones.

## Capabilities

### New Capabilities

- `home-sections`: the six blocks below the marquee.
- `site-footer`: footer on every page.

### Modified Capabilities

None.

## Sanity schema types

- New: `worksBlock`, `servicesBlock`, `processBlock`, `testimonialsBlock`, `faqBlock`, `contactBlock` and their row objects.
- Changed: `footer` (rebuilt for this design).
- Removed: `footerColumn`.

## Out of scope

- Delivering the forms: no mail or CRM service is chosen. Both forms open the visitor's mail client with the fields filled in.
- Case study documents: works cards are edited inside the block.
- Scroll animation.
