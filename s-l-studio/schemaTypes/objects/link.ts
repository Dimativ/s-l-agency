import { defineField, defineType } from 'sanity';

import { HREF_MESSAGE, isHref } from '../lib/href';

export const link = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'Address',
      description: 'Site path (/about/), full URL (https://...) or anchor (#contact).',
      type: 'string',
      validation: (Rule) => Rule.required().custom((value) => isHref(value) || HREF_MESSAGE),
    }),
  ],
  preview: {
    select: { title: 'label', subtitle: 'href' },
  },
});
