import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import { Accent } from '@/components/accent';
import { Typography, type TypographyVariant } from '@/components/typography';

import styles from './styleguide.module.scss';

export const metadata: Metadata = {
  title: 'Style guide',
  robots: { index: false, follow: false },
};

const COLORS = [
  '--color-ink',
  '--color-ink-50',
  '--color-ink-30',
  '--color-ink-20',
  '--color-white',
  '--color-white-50',
  '--color-white-20',
  '--color-white-10',
  '--color-accent',
];

const SAMPLES: Record<TypographyVariant, ReactNode> = {
  h1: (
    <>
      Code that <Accent>ships.</Accent>
    </>
  ),
  h2: (
    <>
      What we do <Accent>best</Accent>
    </>
  ),
  h3: 'Product UI/UX',
  h4: 'Brand-Product Alignment',
  figure: '+94%',
  rowTitle: 'LinkedIn',
  ticker: 'End-to-End Solutions',
  quote: 'Working with S&L Agency showed a rare level of precision.',
  lead: 'One team. Zero handoff gaps. We fuse high-end interface design with engineering.',
  body: 'Complex operational dashboards, real-time data and design systems.',
  nav: 'Case studies',
  menu: 'Services',
  label: 'Product strategy',
  caption: 'Roadmap, MVP Scope & Metrics',
  button: 'Start your project //',
  marquee: 'Awwwards honorable mention',
};

// for comparing the tokens with Figma; development only
export default function StyleGuidePage() {
  if (process.env.NODE_ENV === 'production') notFound();

  return (
    <main>
      <section className={styles.section}>
        <ul className={styles.colors}>
          {COLORS.map((name) => (
            <li key={name}>
              <div className={styles.swatch} style={{ background: `var(${name})` }} />
              <Typography variant="caption">{name}</Typography>
            </li>
          ))}
        </ul>
      </section>
      {(['light', 'dark'] as const).map((tone) => (
        <section key={tone} className={styles.section} data-tone={tone}>
          {Object.entries(SAMPLES).map(([variant, sample]) => (
            <div key={variant} className={styles.row}>
              <Typography variant="caption">{variant}</Typography>
              <div data-variant={variant}>
                <Typography variant={variant as TypographyVariant} as="div">
                  {sample}
                </Typography>
              </div>
            </div>
          ))}
        </section>
      ))}
    </main>
  );
}
