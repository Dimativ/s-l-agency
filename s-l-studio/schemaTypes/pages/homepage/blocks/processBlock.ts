import { defineArrayMember, defineField, defineType } from 'sanity';

export const processBlock = defineType({
  name: 'processBlock',
  title: 'Process',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'titleAccent', title: 'Title, italic part', type: 'string' }),
    defineField({
      name: 'steps',
      title: 'Steps',
      type: 'array',
      of: [defineArrayMember({ type: 'processStep' })],
    }),
    defineField({ name: 'totalLabel', title: 'Total, label', type: 'string' }),
    defineField({ name: 'totalValue', title: 'Total, value', type: 'string' }),
  ],
  preview: {
    prepare() {
      return { title: 'Process' };
    },
  },
});
