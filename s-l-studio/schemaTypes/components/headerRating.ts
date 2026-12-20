import { defineField, defineType } from 'sanity';

import { HREF_MESSAGE, isHref } from '../lib/href';

export const headerRating = defineType({
  name: 'headerRating',
  title: 'Review rating',
  type: 'object',
  description: 'Shown next to the logo as «4.9 ★ Clutch reviews ↗».',
  fields: [
    defineField({
      name: 'value',
      title: 'Rating',
      description: 'For example, 4.9.',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shortLabel',
      title: 'Short label',
      description: 'For phones. Empty: the full label is used.',
      type: 'string',
    }),
    defineField({
      name: 'href',
      title: 'Address',
      type: 'string',
      validation: (Rule) => Rule.required().custom((value) => isHref(value) || HREF_MESSAGE),
    }),
  ],
  preview: {
    select: { title: 'label', subtitle: 'value' },
  },
});
