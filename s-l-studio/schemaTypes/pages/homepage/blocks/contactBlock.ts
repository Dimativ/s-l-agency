import { defineArrayMember, defineField, defineType } from 'sanity';

export const contactBlock = defineType({
  name: 'contactBlock',
  title: 'Contact form',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'titleAccent', title: 'Title, italic part', type: 'string' }),
    defineField({ name: 'titleEnd', title: 'Title, after the italic part', type: 'string' }),
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 2 }),
    defineField({
      name: 'buttonLabel',
      title: 'Button',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'topics',
      title: 'Running topics',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Contact form' };
    },
  },
});
