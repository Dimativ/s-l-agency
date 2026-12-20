import { defineArrayMember, defineField, defineType } from 'sanity';

export const header = defineType({
  name: 'header',
  title: 'Header',
  type: 'document',
  icon: () => '⬆️',
  description: 'The logo text is the organization name from the site settings.',
  fields: [
    defineField({ name: 'rating', title: 'Review rating', type: 'headerRating' }),
    defineField({
      name: 'items',
      title: 'Menu links',
      type: 'array',
      of: [defineArrayMember({ type: 'link' })],
    }),
    defineField({
      name: 'cta',
      title: 'Button',
      description: 'On the right of the header and at the bottom of the mobile menu.',
      type: 'link',
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Header' };
    },
  },
});
