import { defineArrayMember, defineField, defineType } from 'sanity';

export const footer = defineType({
  name: 'footer',
  title: 'Footer',
  type: 'document',
  icon: () => '⬇️',
  fields: [
    defineField({
      name: 'socials',
      title: 'Social links',
      type: 'array',
      of: [defineArrayMember({ type: 'socialRow' })],
    }),
    defineField({ name: 'description', title: 'Under the logo', type: 'text', rows: 2 }),
    defineField({ name: 'navTitle', title: 'Links title', type: 'string' }),
    defineField({
      name: 'links',
      title: 'Links',
      type: 'array',
      of: [defineArrayMember({ type: 'link' })],
    }),
    defineField({ name: 'newsletterTitle', title: 'Newsletter title', type: 'string' }),
    defineField({ name: 'newsletterText', title: 'Newsletter text', type: 'text', rows: 2 }),
    defineField({ name: 'newsletterButton', title: 'Newsletter button', type: 'string' }),
    defineField({ name: 'detailsTitle', title: 'Details title', type: 'string' }),
    defineField({
      name: 'details',
      title: 'Details',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'wordmark',
      title: 'Giant wordmark',
      type: 'string',
      description: 'For example, «S&L».',
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Footer' };
    },
  },
});
