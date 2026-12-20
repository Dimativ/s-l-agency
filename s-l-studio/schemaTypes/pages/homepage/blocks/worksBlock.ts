import { defineArrayMember, defineField, defineType } from 'sanity';

export const worksBlock = defineType({
  name: 'worksBlock',
  title: 'Selected works',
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
    defineField({ name: 'link', title: 'Link', type: 'link' }),
    defineField({
      name: 'projects',
      title: 'Projects',
      type: 'array',
      of: [defineArrayMember({ type: 'workProject' })],
    }),
    defineField({ name: 'stat', title: 'Figure card', type: 'workStat' }),
    defineField({ name: 'moreValue', title: 'Last card, figure', type: 'string' }),
    defineField({ name: 'moreLink', title: 'Last card, link', type: 'link' }),
  ],
  preview: {
    prepare() {
      return { title: 'Selected works' };
    },
  },
});
