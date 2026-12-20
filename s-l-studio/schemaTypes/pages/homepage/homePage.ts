import { defineField, defineType } from 'sanity';

import { homePageBlocksTypes } from './blocks';

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  icon: () => '🏠',
  fields: [
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      options: { collapsible: true, collapsed: false },
    }),
    defineField({ name: 'blocks', title: 'Blocks', type: 'array', of: homePageBlocksTypes }),
  ],
  preview: {
    prepare() {
      return { title: 'Home page' };
    },
  },
});
