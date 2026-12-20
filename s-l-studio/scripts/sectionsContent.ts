// Texts of the sections below the marquee and of the footer, from the Figma home page.
// The reviews, figures and projects are the mockup's: replace them with real ones before launch.
const link = (label: string, href: string) => ({ _type: 'link', label, href });
const keyed = <T extends object>(type: string, items: T[]) =>
  items.map((item, index) => ({ _type: type, _key: `${type}${index}`, ...item }));

/** `image(name, alt)` returns the field value of an uploaded file from scripts/assets. */
export type ImageFactory = (name: string, alt: string) => object;

export const imageFiles = [
  'work-sors',
  'work-aether',
  'work-aura',
  'work-kronos',
  'work-stat',
  'process-discover',
];

export const sections = (image: ImageFactory) => {
  const shot = (name: string, alt: string) => [{ _key: name, ...image(name, alt) }];
  const points = (rows: [string, string][]) =>
    keyed(
      'servicePoint',
      rows.map(([name, detail]) => ({ name, detail })),
    );

  return [
    {
      _type: 'worksBlock',
      _key: 'works',
      title: 'Selected',
      titleAccent: 'works',
      note: 'Case studies 2022–2026',
      link: link('View all 08', '/case-studies/'),
      projects: keyed('workProject', [
        {
          category: '01 - Gaming',
          title: 'Sors',
          description: 'One ecosystem, one identity, every title.',
          stack: 'Tech stack - Next.js / GSAP / Node',
          images: shot('work-sors', 'Dark gaming store screens laid out diagonally'),
          tone: 'light',
        },
        {
          category: '02 - Fintech / Web3',
          title: 'Aether',
          description: 'One ecosystem, one identity, every title.',
          stack: 'Tech stack - Figma / React / Web3.js / Three.js',
          images: shot('work-aether', 'Crypto wallet app on a phone'),
          tone: 'light',
        },
        {
          category: '03 - E-commerce / Beauty',
          title: 'Aura Essentials',
          description:
            'Editorial mobile commerce built to turn product discovery into instant checkout.',
          stack: 'Tech stack - Shopify Hydrogen / React / GSAP',
          images: shot('work-aura', 'Beauty shop product pages on two phones'),
          tone: 'dark',
        },
        {
          category: '04 - Logistics / Enterprise',
          title: 'Kronos Freight',
          description:
            'Real-time global fleet telemetry and automated dispatch system built for zero-downtime operations.',
          stack: 'Tech stack - React / TypeScript / WebGL',
          images: shot('work-kronos', 'Payments web app on a tablet held in two hands'),
          tone: 'light',
        },
      ]),
      stat: {
        _type: 'workStat',
        label: 'Conversion lift',
        value: '+34%',
        caption: 'Post-redesign avg.',
        image: image('work-stat', ''),
      },
      moreValue: '+8',
      moreLink: link('Explore', '/case-studies/'),
    },
    {
      _type: 'servicesBlock',
      _key: 'services',
      title: 'What we do',
      titleAccent: 'best',
      note: 'Scroll //',
      items: keyed('serviceRow', [
        {
          title: 'Product UI/UX',
          description:
            'High-end interfaces engineered to drive conversion and scale. We build complete design systems, not just pretty screens.',
          points: points([
            ['Product strategy', 'Roadmap, MVP Scope & Metrics'],
            ['Brand identity', 'Guidelines & Visual Foundation'],
            ['Prototyping & motion', 'Interactive Dips & Micro-Interactions'],
            ['Design systems', 'Figma Tokens & React Components'],
            ['UX research & audits', 'User Flows & Friction Analysis'],
          ]),
          href: '/services/',
          tone: 'dark',
        },
        {
          title: 'Frontend engineering',
          description:
            'High-performance Next.js architectures. Fast load times, pixel-accurate execution, and zero handoff lag from design to production.',
          points: points([
            ['React / Next.js', 'SSR Architecture & App Router'],
            ['E-commerce', 'Shopify Plus & Headless Checkouts'],
            ['Performance & SEO', 'Core Web Vitals & Edge Caching'],
            ['Headless CMS', 'Sanity, Strapi & Content APIs'],
            ['WebGL & 3D', 'Three.js Shaders & Performance'],
          ]),
          href: '/services/',
          tone: 'dark',
        },
        {
          title: 'End-to-end solutions',
          description:
            'From initial concept to live deployment. One accountable team handling both design and code under a single timeline.',
          points: points([
            ['Discovery to deployment', 'Full-Cycle Product Delivery'],
            ['Maintenance retainers', 'SLA, Security & Continuous Support'],
            ['Post-launch growth', 'CRO, Iterations & Feature Scale'],
            ['Dedicated squad', 'Senior Designers & Engineers'],
          ]),
          href: '/services/',
          tone: 'light',
        },
      ]),
    },
    {
      _type: 'processBlock',
      _key: 'process',
      title: 'Four steps.',
      titleAccent: 'No chaos.',
      steps: keyed('processStep', [
        {
          title: 'Discover',
          text: 'We audit before we build. Analyzing market friction, user behavior, and competitor gaps to eliminate guesswork before writing a single line of code.',
          outputs: 'Brief — Research report — Roadmap',
          duration: 'Week 1–2',
          image: image('process-discover', ''),
        },
        { title: 'Design' },
        { title: 'Code' },
        { title: 'Launch' },
      ]),
      totalLabel: 'Total duration',
      totalValue: '8 weeks',
    },
    {
      _type: 'testimonialsBlock',
      _key: 'testimonials',
      title: 'Don’t take',
      titleAccent: 'our word.',
      quote:
        'Working with S&L Agency showed a rare level of product maturity for this market. Strict adherence to deadlines, deep immersion in our business model, and a complete absence of template-driven solutions.\n\nWe didn’t just get a redesign; we got a functional scaling tool that immediately boosted key engagement and lead generation metrics.',
      quoteName: 'Client name',
      quoteRole: 'Role, company',
      reviews: keyed('review', [
        {
          title: 'Brand-Product Alignment',
          text: 'S&L bridged the gap between our brand and technology with a unified, forward-thinking design language. Our platform finally matches the maturity of our code.',
          author: 'Founder, Scale Logistics',
        },
        {
          title: 'Engineering Synergy & Precision',
          text: 'S&L Agency bridged design and development with an engineering-first approach, delivering a robust interface architecture that sets a new benchmark for technical execution.',
          author: 'Head of Product, Fintech OS',
        },
        {
          title: 'Accelerated Market Entry',
          text: 'Eight weeks from kickoff to a full-scale platform launch. S&L’s operational discipline is unparalleled. Their structured editorial-style process eliminated bottlenecks, enabling us to go to market ahead of schedule with zero missed deadlines.',
          author: 'CMO, Enterprise SaaS',
        },
      ]),
      statValue: '+94%',
      statCaption: 'User conversion rate',
    },
    {
      _type: 'faqBlock',
      _key: 'faq',
      title: 'FAQ',
      items: keyed('faqItem', [
        {
          question: 'How do you handle both design and development in one workflow?',
          answer:
            'We operate as a unified Style & Logic unit. Our designers and frontend engineers work in parallel from day one—building modular Figma systems alongside clean, production-ready code so nothing gets lost in translation or delayed at handoff.',
        },
        {
          question: 'Can we hire you only for UI/UX design or only for frontend engineering?',
          answer:
            'Yes. You can bring us in for design only, for frontend only, or for the full cycle. Design projects end with an organized Figma file and a component system your developers can build from. Engineering projects start from your existing designs, and we flag anything that needs clarifying before we write code.',
        },
        {
          question: 'What types of projects and tech stacks do you specialize in?',
          answer:
            'Mostly digital products for fintech and Web3, enterprise SaaS, and e-commerce: marketing sites, dashboards, storefronts and design systems. On the frontend we work with React, Next.js and TypeScript, with GSAP, Three.js and WebGL for motion and 3D. For content and commerce we use headless CMSs such as Sanity and Strapi, and Shopify.',
        },
        {
          question: 'How long does a typical project take from kickoff to launch?',
          answer:
            'About eight weeks for a typical project. The first one to two weeks go to discovery: research, scope and a roadmap. Design, development and launch follow. A smaller scope can move faster and a larger platform takes longer, so you get a timeline for your project once discovery is done.',
        },
        {
          question: 'How do we communicate and track progress during the project?',
          answer:
            'You talk directly to the designers and engineers doing the work. We agree on a channel and a regular check-in at kickoff, and you follow progress in Figma and on a live preview link, so you can comment on real screens as they take shape instead of waiting for a final reveal.',
        },
      ]),
    },
    {
      _type: 'contactBlock',
      _key: 'contact',
      title: 'Let’s',
      titleAccent: 'build it',
      titleEnd: '.',
      text: 'Tell us what you’re building. We’ll reply within 24 hours with next steps, no sales fluff.',
      buttonLabel: 'Send it //',
      topics: [
        'FinTech & Banking',
        'Enterprise SaaS',
        'End-to-End Solutions',
        'Design Systems',
        'Product UI/UX',
        'Multi-Page E-Commerce',
      ],
    },
  ];
};

export const footer = {
  _id: 'footer',
  _type: 'footer',
  socials: keyed('socialRow', [
    { prefix: 'IN //', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { prefix: 'BE //', label: 'Behance', href: 'https://www.behance.net/' },
    { prefix: 'IG //', label: 'Instagram', href: 'https://www.instagram.com/' },
  ]),
  description: 'Product design and frontend engineering studio building scalable digital systems.',
  navTitle: 'Navigate',
  links: keyed('link', [
    link('About', '/about/'),
    link('Services', '/services/'),
    link('Case Studies', '/case-studies/'),
    link('Blog', '/blog/'),
  ]),
  newsletterTitle: 'Dispatch // Notes',
  newsletterText:
    'Occasional notes on product UI/UX, design systems, and frontend architecture. No fluff, zero spam.',
  newsletterButton: 'Join //',
  detailsTitle: 'Agency details',
  details: ['Remote-First // Worldwide', 'hello@sl-agency.com', 'Mon–Fri, 09:00–18:00 (UTC+2)'],
  wordmark: 'S&L',
};

export const contactEmail = 'hello@sl-agency.com';
