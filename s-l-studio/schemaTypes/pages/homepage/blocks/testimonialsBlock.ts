import { defineArrayMember, defineField, defineType } from 'sanity';

export const testimonialsBlock = defineType({
  name: 'testimonialsBlock',
  title: 'Testimonials',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'titleAccent', title: 'Title, italic part', type: 'string' }),
    defineField({ name: 'quote', title: 'Quote', type: 'text', rows: 8 }),
    defineField({ name: 'quoteName', title: 'Quote author', type: 'string' }),
    defineField({ name: 'quoteRole', title: 'Quote author role', type: 'string' }),
    defineField({
      name: 'reviews',
      title: 'Reviews',
      type: 'array',
      of: [defineArrayMember({ type: 'review' })],
    }),
    defineField({ name: 'statValue', title: 'Figure', type: 'string' }),
    defineField({ name: 'statCaption', title: 'Figure caption', type: 'string' }),
  ],
  preview: {
    prepare() {
      return { title: 'Testimonials' };
    },
  },
});
