import { defineArrayMember, defineField, defineType } from 'sanity';

export const serviceRow = defineType({
  name: 'serviceRow',
  title: 'Service',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
    defineField({
      name: 'points',
      title: 'Points',
      type: 'array',
      of: [defineArrayMember({ type: 'servicePoint' })],
    }),
    defineField({ name: 'href', title: 'Address', type: 'string' }),
    defineField({
      name: 'tone',
      title: 'Text colour',
      type: 'string',
      options: { list: ['light', 'dark'], layout: 'radio', direction: 'horizontal' },
      initialValue: 'dark',
    }),
  ],
  preview: { select: { title: 'title' } },
});
