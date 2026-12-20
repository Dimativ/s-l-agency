import { defineArrayMember, defineField, defineType } from 'sanity';

export const workProject = defineType({
  name: 'workProject',
  title: 'Project card',
  type: 'object',
  fields: [
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      description: 'For example, «01 - Gaming».',
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
    defineField({ name: 'stack', title: 'Tech stack', type: 'string' }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [defineArrayMember({ type: 'imageWithAlt' })],
      description: 'Two or more get switches in the corner.',
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'tone',
      title: 'Text colour',
      type: 'string',
      options: { list: ['light', 'dark'], layout: 'radio', direction: 'horizontal' },
      initialValue: 'light',
    }),
    defineField({ name: 'href', title: 'Address', type: 'string' }),
  ],
  preview: { select: { title: 'title', subtitle: 'category', media: 'images.0' } },
});
