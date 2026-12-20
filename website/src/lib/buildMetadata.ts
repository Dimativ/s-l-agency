import type { Metadata } from 'next';

interface Seo {
  metaTitle?: string | null;
  metaDescription?: string | null;
  canonicalUrl?: string | null;
  index?: string | null;
  follow?: string | null;
  ogImage?: { asset: { url: string | null } | null } | null;
}

interface BuildMetadataArgs {
  seo: Seo | null | undefined;
  /** Path of the page with its trailing slash, e.g. '/' or '/about/'. */
  path: string;
  fallbackTitle: string;
}

/** Page metadata from the CMS. The canonical is the page itself unless the CMS overrides it. */
export function buildMetadata({ seo, path, fallbackTitle }: BuildMetadataArgs): Metadata {
  const title = seo?.metaTitle || fallbackTitle;
  const description = seo?.metaDescription || undefined;
  const canonical = seo?.canonicalUrl || path;
  const ogImage = seo?.ogImage?.asset?.url;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      title,
      description,
      url: canonical,
      images: ogImage
        ? [{ url: `${ogImage}?w=1200&h=630&fit=crop`, width: 1200, height: 630 }]
        : [],
    },
    robots: { index: seo?.index !== 'noindex', follow: seo?.follow !== 'nofollow' },
  };
}
