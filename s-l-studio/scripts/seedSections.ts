/**
 * Appends the sections below the marquee to the published home page and creates the footer.
 * Run from s-l-studio/: `npm run seed:sections`. Blocks and documents that already exist are left
 * as they are.
 */
import { createReadStream } from 'node:fs';
import { resolve } from 'node:path';
import { getCliClient } from 'sanity/cli';

import { contactEmail, footer, imageFiles, sections } from './sectionsContent';

const client = getCliClient({ apiVersion: '2025-01-01' });

async function seed() {
  const page = await client.getDocument('homePage');
  if (!page) throw new Error('No homePage: run `npm run seed:home` first');

  const assets = new Map<string, string>();
  for (const name of imageFiles) {
    const asset = await client.assets.upload(
      'image',
      createReadStream(resolve(`scripts/assets/${name}.jpg`)),
      { filename: `${name}.jpg` },
    );
    assets.set(name, asset._id);
  }

  const existing = new Set((page.blocks ?? []).map((block: { _key: string }) => block._key));
  const missing = sections((name, alt) => ({
    _type: 'imageWithAlt',
    alt,
    asset: { _type: 'reference', _ref: assets.get(name) },
  })).filter((block) => !existing.has(block._key));

  const transaction = client
    .transaction()
    .createIfNotExists(footer)
    .patch('siteSettings', (patch) => patch.setIfMissing({ contactEmail }));
  if (missing.length) {
    // fails instead of overwriting when someone edits the page in the meantime
    transaction.patch('homePage', (patch) =>
      patch.ifRevisionId(page._rev).setIfMissing({ blocks: [] }).append('blocks', missing),
    );
  }
  await transaction.commit();

  console.log(`Done: footer, ${missing.length} blocks added`);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
