import { defineField, defineType } from 'sanity';

export const processStep = defineType({
  name: 'processStep',
  title: 'Step',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 3 }),
    defineField({ name: 'outputs', title: 'Results', type: 'string' }),
    defineField({ name: 'duration', title: 'Duration', type: 'string' }),
    defineField({ name: 'image', title: 'Background image', type: 'imageWithAlt' }),
  ],
  preview: { select: { title: 'title', subtitle: 'duration', media: 'image' } },
});
