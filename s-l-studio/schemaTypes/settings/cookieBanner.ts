import { defineField, defineType } from 'sanity';

export const cookieBanner = defineType({
  name: 'cookieBanner',
  title: 'Cookie banner',
  type: 'document',
  icon: () => '🍪',
  fields: [
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required().max(400),
    }),
    defineField({ name: 'privacyLink', title: 'Privacy policy link', type: 'link' }),
    defineField({
      name: 'acceptLabel',
      title: 'Accept button',
      type: 'string',
      validation: (Rule) => Rule.required().max(24),
    }),
    defineField({
      name: 'declineLabel',
      title: 'Decline button',
      type: 'string',
      validation: (Rule) => Rule.required().max(24),
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Cookie banner' };
    },
  },
});
