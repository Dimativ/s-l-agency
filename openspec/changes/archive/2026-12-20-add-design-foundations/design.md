## Context

Source: Figma file `AG6e07toaSIwOXdHLwZKi5`, frames `17:458` (home, 1440px) and `142:2` (home, 390px). The file has no variables and no text or colour styles, so the values below were read from the layers. Names are ours.

## Decisions

### Colours

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#0f0f0f` | dark sections, text on light |
| `--color-white` | `#ffffff` | light sections, text on dark |
| `--color-accent` | `#ff007a` | highlight, buttons, accents |

Lines and muted text are ink or white at 50%, 20% and 10%: `--color-ink-50`, `--color-ink-20`, `--color-white-50`, `--color-white-20`, `--color-white-10`.

Three step titles use `#ecebe6`. It appears nowhere else, so it is treated as white.

### Type scale

Sizes are px, desktop (1440) → mobile (390).

| Variant | Font | Weight | Size | Line height | Tracking | Case |
|---|---|---|---|---|---|---|
| `h1` | Space Grotesk | 700 | 116 → 64 | 1.04 → 1 | -3px | upper |
| `h2` | Space Grotesk | 700 | 64 → 32 | 1 | -0.015em → -0.02em | upper |
| `h3` | Inter | 700 | 32 → 24 | 38px | -0.5px | upper |
| `h4` | Inter | 700 | 24 → 18 | 30px | 0 | upper |
| `figure` | Inter | 700 | 104 → 64 | 1.15 → 0.95 | -0.015em | upper |
| `rowTitle` | Inter | 700 | 104 → 44 | 1.15 → 0.95 | -0.015em | upper |
| `ticker` | Space Grotesk | 500 → 300 | 64 → 24 | 64px → 38px | -0.015em → -0.5px | upper |
| `quote` | Newsreader italic | 400 | 24 | 38px → 30px | -0.015em → 0 | none |
| `lead` | Inter | 400 | 18 → 16 | 26px → 22px | 0 | none |
| `body` | Inter | 400 | 16 | 24px | 0 | none |
| `nav` | Inter | 500 | 16 | 24px | 0 | upper |
| `label` | Inter | 500 | 13 | 18px | 0.5px | upper |
| `caption` | Inter | 400 | 13 | 18px | 0.5px | none |
| `button` | Inter | 700 | 13 | 24px | 0.5px | upper |
| `marquee` | Inter | 400 | 13 | 24px | 0 | upper |

- `rowTitle` is the large social links; `figure` is the step numbers and result figures.
- The serif word inside a heading ("works", "No chaos.", "ships.") is not a variant. `<Accent>` inside an `h1` or `h2` switches to Newsreader italic with no uppercase and inherits the size. It is 700 in `h1`, 400 in `h2`.
- The logo and the giant `S&L /` wordmark are one-off elements, styled in the header and footer changes.

### Fluid sizes

Figma has no frame between 390 and 1440. Sizes marked `→` interpolate with `clamp()` between those widths through `fluid($min, $max)`, so there is no jump. Line height, tracking and weight switch at `$mobile`.

### Layout

| Token | Desktop | Mobile |
|---|---|---|
| side padding `--gutter` | 32px | 16px |
| column gap | 16px | 16px |
| space between sections `--section-gap` | 120px | 64px |

Breakpoints, desktop first: `$tablet: 1100px`, `$mobile: 767px`. These are our choice. Corners are square everywhere; there are no shadows.

Content runs to the gutters with no maximum width up to 1440px. Above that the container stops at 1440px and is centred, while section backgrounds stay full width.

### Typography component

```tsx
<Typography variant="h2" color="white">
  What we do <Accent>best</Accent>
</Typography>
```

Props: `variant`, `as` (element override), `color` (`inherit` by default), `className`, `id`, `children`. The variant sets the look and `as` sets the heading level, so a page keeps one `h1` and no skipped levels.

### Fonts

All four are on Google Fonts and self-hosted by `next/font`, Latin subset only. Inter and Newsreader are variable and need italics. JetBrains Mono is used only for the marquee's separators and is not preloaded.

### Sanity and caching

No schema, GROQ query or cache tag is involved.

## Risks

- Accent pink on white has a contrast of about 3.8:1, below the 4.5:1 that WCAG AA asks of small text. On ink it is about 5:1. Pink small text is therefore used on dark only; on white, pink is for large text and fills.
- Figma mixes similar styles. These are merged: Inter Black and Bold at 104px and 32px become Bold; the accent in `h1` is Bold on desktop and SemiBold on mobile, and becomes Bold.
