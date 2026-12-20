import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: 'cn2a2trh',
    dataset: 'production',
  },
  deployment: {
    appId: 'rimynuhrkeua85ss5j6v1xue',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
  typegen: {
    path: '../website/src/**/*.{ts,tsx}',
    schema: './schema.json',
    generates: '../website/src/sanity/sanity.types.ts',
    overloadClientMethods: true,
  },
});
