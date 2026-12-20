/**
 * Creates the site settings, header and home page with the texts from Figma.
 * Run from s-l-studio/: `npm run seed:home` (uses your `sanity login`). Documents that already exist
 * are left as they are.
 */
import { createReadStream } from 'node:fs';
import { resolve } from 'node:path';
import { getCliClient } from 'sanity/cli';

import { header, homePage, siteSettings } from './homeContent';

const client = getCliClient({ apiVersion: '2025-01-01' });

async function seed() {
  const poster = await client.assets.upload(
    'image',
    createReadStream(resolve('scripts/assets/showreel-poster.jpg')),
    { filename: 'showreel-poster.jpg' },
  );

  await client
    .transaction()
    .createIfNotExists(siteSettings)
    .createIfNotExists(header)
    .createIfNotExists(homePage(poster._id))
    .commit();

  console.log('Done: siteSettings, header, homePage');
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
