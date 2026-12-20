import { defineArrayMember, defineField, defineType } from 'sanity';

export const marqueeBlock = defineType({
  name: 'marqueeBlock',
  title: 'Marquee',
  type: 'object',
  description: 'A white strip of short facts that scrolls on its own.',
  fields: [
    defineField({
      name: 'items',
      title: 'Facts',
      description: 'Separators are added by the site.',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      validation: (Rule) => Rule.required().min(3),
    }),
  ],
  preview: {
    select: { items: 'items' },
    prepare({ items }) {
      return { title: 'Marquee', subtitle: Array.isArray(items) ? items.join(' · ') : undefined };
    },
  },
});
