import { defineField, defineType } from 'sanity';

import { optionalHref } from '../lib/href';

// A link whose page may not exist yet: without an address the site shows the label as plain text
export const optionalLink = defineType({
  name: 'optionalLink',
  title: 'Link (address optional)',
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
      description: 'Optional. Add it when the page exists.',
      type: 'string',
      validation: (Rule) => Rule.custom(optionalHref),
    }),
  ],
  preview: {
    select: { title: 'label', href: 'href' },
    prepare({ title, href }) {
      return { title, subtitle: href || 'No address' };
    },
  },
});
