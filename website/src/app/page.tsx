import type { Metadata } from 'next';

import { BlockRenderer } from '@/components/blockRenderer';
import { homeRegistry } from '@/components/blockRenderer/registries/home';
import { buildMetadata } from '@/lib/buildMetadata';
import { homePageQuery } from '@/sanity/queries';
import { sanityFetch } from '@/sanity/sanityFetch';

const getHomePage = () => sanityFetch({ query: homePageQuery, tags: ['homePage'] });

export async function generateMetadata(): Promise<Metadata> {
  const page = await getHomePage();
  return buildMetadata({ seo: page?.seo, path: '/', fallbackTitle: 'S&L Agency' });
}

export default async function HomePage() {
  const page = await getHomePage();

  return (
    <main>
      <BlockRenderer registry={homeRegistry} blocks={page?.blocks} />
    </main>
  );
}
