import { defineField, defineType } from 'sanity';

export const socialRow = defineType({
  name: 'socialRow',
  title: 'Social link',
  type: 'object',
  fields: [
    defineField({
      name: 'prefix',
      title: 'Short mark',
      type: 'string',
      description: 'For example, «IN //».',
    }),
    defineField({
      name: 'label',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'Address',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: { select: { title: 'label', subtitle: 'href' } },
});
