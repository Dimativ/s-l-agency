import { defineField, defineType } from 'sanity';

export const review = defineType({
  name: 'review',
  title: 'Review',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 5 }),
    defineField({ name: 'author', title: 'Author', type: 'string' }),
  ],
  preview: { select: { title: 'title', subtitle: 'author' } },
});
