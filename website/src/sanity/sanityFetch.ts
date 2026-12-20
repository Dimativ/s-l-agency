import type { QueryParams } from 'next-sanity';
import { cacheLife, cacheTag } from 'next/cache';

import type { ClientReturn } from '@sanity/client';

import { client } from './client';

interface SanityFetchArgs<Query extends string> {
  query: Query;
  params?: QueryParams;
  /** Cache tags the revalidation webhook expires; see TYPE_TO_TAGS in app/api/revalidate. */
  tags: string[];
}

export async function sanityFetch<const Query extends string>({
  query,
  params = {},
  tags,
}: SanityFetchArgs<Query>): Promise<ClientReturn<Query>> {
  'use cache';
  // the webhook keeps production fresh; it does not reach a local server
  if (process.env.NODE_ENV === 'production') cacheLife('max');
  else cacheLife('minutes');
  cacheTag(...tags);

  return client.fetch(query, params);
}
