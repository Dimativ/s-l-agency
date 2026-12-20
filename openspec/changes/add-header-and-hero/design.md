## Context

Figma `AG6e07toaSIwOXdHLwZKi5`: header `120:423`, hero `120:436`–`120:514`, mobile `142:9`–`142:101`, mobile menu `142:47`, pressed state `142:161`.

## Content delivery

The project runs with Cache Components, so `sanityFetch({query, params, tags})` is a `'use cache'` function that calls `cacheTag(...tags)`. Its lifetime is `max` in production, where the webhook keeps it fresh, and `minutes` in development, where no webhook arrives.

The client reads the API directly (`useCdn: false`): requests only happen on a cache miss, and the Sanity CDN could hand back the old document right after a publish.

`POST /api/revalidate/` checks the signature with `parseBody` from `next-sanity/webhook`, then calls `revalidateTag(tag, {expire: 0})`, so the first visitor after a publish gets the new content.

| Document type | Tags |
|---|---|
| `siteSettings` | `siteSettings` |
| `header` | `header` |
| `homePage` | `homePage` |

URLs end with a slash (`trailingSlash: true`), so the webhook address does too.

## Schema

```ts
header       { items: link[], cta: link, rating: headerRating }
headerRating { value, label, shortLabel, href }
homeHeroBlock {
  titleTop, titleBottom, titleAccent,   // "Design that sells." / "Code that" / "ships."
  lead,                                 // paragraphs with bold and italic only
  primaryLink: link, secondaryLink: link,
  showreel: { label, duration, poster: imageWithAlt, video: file }
}
marqueeBlock { items: string[] }
```

## Queries

```groq
*[_type == "header"][0]{ items[]{_key, label, href}, cta{label, href}, rating }

*[_type == "homePage"][0]{
  seo{..., ogImage{..., asset->{url}}},
  blocks[]{
    _key, _type,
    _type == "homeHeroBlock" => {
      titleTop, titleBottom, titleAccent, lead, primaryLink, secondaryLink,
      showreel{label, duration, poster{..., asset->{url}}, "videoUrl": video.asset->url}
    },
    _type == "marqueeBlock" => { items }
  }
}
```

## Layout

- **Header**: 32px above and 16px below the row on desktop, 16px and 8px on mobile. It sticks to the top. Navigation turns into the menu button at `$tablet`.
- **Menu**: white panel under the header with 32px links, an ink "Book a Call" row that turns pink when hovered or pressed, and ink at 95% over the page. Escape, a link, a click on the overlay, or moving focus out of the header closes it.
- **Heading**: the second line is right-aligned on desktop; on mobile everything is left-aligned and the pink word takes its own line.
- **Below the heading**: three columns, text in the first and showreel in the third. Two columns at `$tablet`. One on mobile, in the order lead, showreel, links.
- **Showreel**: play and mute sit above the poster on desktop and on it on mobile. Without a video only the poster and caption show, never dead controls. It does not autoplay.
- **Marquee**: 80px high, 52px on mobile. It does not stop on hover; it stands still under reduced motion.

## Decisions

- `↗`, `★` and `✦` typed in CMS text are drawn as icons by the `GlyphText` component. The web version of Inter lacks them, and iOS would show `↗` as an emoji.
- Figma has no hover states except the pressed menu row. Buttons follow it: solid turns pink, outlined ones fill with their own colour.
- Figma has no icons for pause and sound on; they come from Phosphor, the set the other two belong to.
- Figma's marquee mixes JetBrains Mono into some items by mistake. Everything is Inter, and the font is no longer loaded.
- Newsreader is drawn at optical size 14, the cut Figma uses; Google's default is 16, which is about 6% narrower.
- The showreel starts with sound, since it only plays after a click.
