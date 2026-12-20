import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

import { visionTool } from '@sanity/vision';

import { schemaTypes } from './schemaTypes';
import { SINGLETON_TYPES, structure } from './structure';

export default defineConfig({
  name: 'default',
  title: 's-l agency',

  projectId: 'cn2a2trh',
  dataset: 'production',

  plugins: [structureTool({ structure }), visionTool()],

  schema: {
    types: schemaTypes,
    // singletons live at fixed ids in the sidebar, so they are never offered as new documents
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
  },

  document: {
    actions: (actions, { schemaType }) =>
      SINGLETON_TYPES.has(schemaType)
        ? actions.filter(({ action }) => action !== 'duplicate' && action !== 'delete')
        : actions,
  },
});
