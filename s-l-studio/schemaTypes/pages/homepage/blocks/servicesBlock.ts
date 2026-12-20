import { defineArrayMember, defineField, defineType } from 'sanity';

export const servicesBlock = defineType({
  name: 'servicesBlock',
  title: 'Services',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'titleAccent', title: 'Title, italic part', type: 'string' }),
    defineField({ name: 'note', title: 'Note', type: 'string' }),
    defineField({
      name: 'cursorLabel',
      title: 'Cursor label',
      description: 'In the circle that follows the mouse over the services. Empty: «View all».',
      type: 'string',
      validation: (Rule) => Rule.max(12),
    }),
    defineField({
      name: 'items',
      title: 'Services',
      type: 'array',
      of: [defineArrayMember({ type: 'serviceRow' })],
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Services' };
    },
  },
});
