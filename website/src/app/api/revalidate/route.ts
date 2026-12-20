import { parseBody } from 'next-sanity/webhook';
import { revalidateTag } from 'next/cache';
import type { NextRequest } from 'next/server';

// document type → cache tags that show its content; a type missing here never reaches the site
const TYPE_TO_TAGS: Record<string, string[]> = {
  // the contact email is read by the home page and the footer too
  siteSettings: ['siteSettings', 'homePage', 'footer'],
  header: ['header'],
  footer: ['footer'],
  homePage: ['homePage'],
};

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ message: 'SANITY_REVALIDATE_SECRET is not set' }, { status: 500 });
  }

  const { isValidSignature, body } = await parseBody<{ _type?: string }>(request, secret);
  if (!isValidSignature) {
    return Response.json({ message: 'Invalid signature' }, { status: 401 });
  }

  const tags = TYPE_TO_TAGS[body?._type ?? ''] ?? [];
  // expire at once: the first visitor after a publish gets the new content
  for (const tag of tags) revalidateTag(tag, { expire: 0 });

  return Response.json({ revalidated: tags });
}
