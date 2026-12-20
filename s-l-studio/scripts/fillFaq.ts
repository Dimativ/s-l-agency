/**
 * Fills in the FAQ answers of the published home page that are still empty; written ones stay.
 * Run from s-l-studio/: `npm run fill:faq`.
 */
import { getCliClient } from 'sanity/cli';

import { sections } from './sectionsContent';

interface FaqItem {
  _key: string;
  answer?: string;
}

const client = getCliClient({ apiVersion: '2025-01-01' });

async function fill() {
  const faq = sections(() => ({})).find(({ _type }) => _type === 'faqBlock');
  const items = (faq as unknown as { items: FaqItem[] }).items;
  const answers = Object.fromEntries(
    items.map(({ _key, answer }) => [`blocks[_key=="faq"].items[_key=="${_key}"].answer`, answer]),
  );
  await client.patch('homePage').setIfMissing(answers).commit();
  console.log('Done: empty FAQ answers filled');
}

fill().catch((error) => {
  console.error(error);
  process.exit(1);
});
