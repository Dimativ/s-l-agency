// Texts of the header and the first screen, from the Figma home page
const link = (label: string, href: string) => ({ _type: 'link', label, href });
const span = (_key: string, text: string, marks: string[] = []) => ({
  _type: 'span',
  _key,
  text,
  marks,
});

export const siteSettings = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  orgName: 'S&L Agency',
};

export const header = {
  _id: 'header',
  _type: 'header',
  rating: {
    _type: 'headerRating',
    value: '4.9',
    label: 'Clutch reviews',
    shortLabel: 'Clutch',
    // the agency's own profile address is not in the design
    href: 'https://clutch.co/',
  },
  items: [
    { _key: 'about', ...link('About', '/about/') },
    { _key: 'services', ...link('Services', '/services/') },
    { _key: 'cases', ...link('Case Studies', '/case-studies/') },
    { _key: 'blog', ...link('Blog', '/blog/') },
  ],
  cta: link('Book a Call', '/#contact'),
};

export const homePage = (posterId: string) => ({
  _id: 'homePage',
  _type: 'homePage',
  seo: {
    _type: 'seo',
    metaTitle: 'S&L Agency — Design that sells. Code that ships.',
    metaDescription:
      'One team. Zero handoff gaps. We fuse high-end interface design with production-grade engineering.',
    index: 'index',
    follow: 'follow',
  },
  blocks: [
    {
      _type: 'homeHeroBlock',
      _key: 'hero',
      titleTop: 'Design that sells.',
      titleBottom: 'Code that',
      titleAccent: 'ships.',
      lead: [
        {
          _type: 'block',
          _key: 'lead',
          style: 'normal',
          markDefs: [],
          children: [
            span('a', 'One team. '),
            span('b', 'Zero handoff gaps.', ['strong', 'em']),
            span(
              'c',
              ' We fuse high-end interface design with production-grade engineering, so what you approve in Figma is exactly what goes live, only faster.',
            ),
          ],
        },
      ],
      primaryLink: link('Start your project //', '#contact'),
      secondaryLink: link('Selected work —', '#work'),
      showreel: {
        _type: 'showreel',
        label: 'Agency showreel',
        duration: '00:45',
        poster: {
          _type: 'imageWithAlt',
          alt: 'Colourful printed posters laid out in diagonal rows',
          asset: { _type: 'reference', _ref: posterId },
        },
      },
    },
    {
      _type: 'marqueeBlock',
      _key: 'marquee',
      items: [
        '4.9★ Clutch rated',
        'Awwwards honorable mention',
        '120+ products shipped',
        'Figma partner',
        'SOC2-ready delivery',
        '14 countries',
        'Avg. launch: 8 weeks',
      ],
    },
  ],
});
