import { defineQuery } from 'next-sanity';

// images are dereferenced to their URL; alt, hotspot and crop come along with `...`
const imageProjection = `{ ..., asset->{ url } }`;

export const siteSettingsQuery = defineQuery(`
  *[_type == "siteSettings"][0]{ orgName, primaryDomain, favicon{ asset->{ url } } }
`);

export const headerQuery = defineQuery(`
  *[_type == "header"][0]{
    items[]{ _key, label, href },
    cta{ label, href },
    rating{ value, label, shortLabel, href }
  }
`);

export const footerQuery = defineQuery(`
  *[_type == "footer"][0]{
    socials[]{ _key, prefix, label, href },
    description,
    navTitle,
    links[]{ _key, label, href },
    newsletterTitle,
    newsletterText,
    newsletterButton,
    detailsTitle,
    details,
    wordmark,
    "email": *[_type == "siteSettings"][0].contactEmail
  }
`);

export const homePageQuery = defineQuery(`
  *[_type == "homePage"][0]{
    seo{ ..., ogImage${imageProjection} },
    blocks[]{
      _key,
      _type,
      _type == "homeHeroBlock" => {
        titleTop,
        titleBottom,
        titleAccent,
        lead,
        primaryLink{ label, href },
        secondaryLink{ label, href },
        showreel{
          label,
          duration,
          poster${imageProjection},
          "videoUrl": video.asset->url
        }
      },
      _type == "marqueeBlock" => { items },
      _type == "worksBlock" => {
        title,
        titleAccent,
        note,
        link{ label, href },
        projects[]{
          _key, category, title, description, stack, tone, href,
          images[]${imageProjection}
        },
        stat{ label, value, caption, image${imageProjection} },
        moreValue,
        moreLink{ label, href }
      },
      _type == "servicesBlock" => {
        title,
        titleAccent,
        note,
        cursorLabel,
        "services": items[]{ _key, title, description, href, tone, points[]{ _key, name, detail } }
      },
      _type == "processBlock" => {
        title,
        titleAccent,
        steps[]{ _key, title, text, outputs, duration, image${imageProjection} },
        totalLabel,
        totalValue
      },
      _type == "testimonialsBlock" => {
        title,
        titleAccent,
        quote,
        quoteName,
        quoteRole,
        reviews[]{ _key, title, text, author },
        statValue,
        statCaption
      },
      _type == "faqBlock" => { title, titleAccent, "questions": items[]{ _key, question, answer } },
      _type == "contactBlock" => {
        title, titleAccent, titleEnd, text, buttonLabel, topics,
        "email": *[_type == "siteSettings"][0].contactEmail
      }
    }
  }
`);
