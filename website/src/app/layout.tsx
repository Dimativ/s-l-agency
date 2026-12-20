import type { Metadata } from 'next';
import { Inter, Newsreader, Space_Grotesk } from 'next/font/google';

import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { SmoothScroll } from '@/components/smoothScroll';
import { footerQuery, headerQuery, siteSettingsQuery } from '@/sanity/queries';
import { sanityFetch } from '@/sanity/sanityFetch';

import './globals.css';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  style: ['normal', 'italic'],
});

const newsreader = Newsreader({
  variable: '--font-newsreader',
  subsets: ['latin'],
  style: 'italic',
  // Figma draws it at optical size 14, see --serif-optical-size
  axes: ['opsz'],
});

const fontVariables = [spaceGrotesk, inter, newsreader].map(({ variable }) => variable).join(' ');

const getSiteSettings = () => sanityFetch({ query: siteSettingsQuery, tags: ['siteSettings'] });

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const favicon = settings?.favicon?.asset?.url;
  const siteUrl =
    settings?.primaryDomain || process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  return {
    // resolves the relative canonical and OG addresses of the pages
    metadataBase: new URL(siteUrl),
    icons: favicon ? { icon: `${favicon}?w=96&h=96&fit=crop&fm=png` } : undefined,
  };
}

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const [settings, header, footer] = await Promise.all([
    getSiteSettings(),
    sanityFetch({ query: headerQuery, tags: ['header'] }),
    sanityFetch({ query: footerQuery, tags: ['footer'] }),
  ]);

  return (
    <html lang="en" className={fontVariables}>
      <body>
        <SmoothScroll />
        <Header header={header} orgName={settings?.orgName ?? 'S&L Agency'} />
        {children}
        <Footer footer={footer} orgName={settings?.orgName ?? 'S&L Agency'} />
      </body>
    </html>
  );
}
