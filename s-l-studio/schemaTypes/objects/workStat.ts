import { defineField, defineType } from 'sanity';

export const workStat = defineType({
  name: 'workStat',
  title: 'Figure card',
  type: 'object',
  fields: [
    defineField({ name: 'label', title: 'Label', type: 'string' }),
    defineField({
      name: 'value',
      title: 'Figure',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'caption', title: 'Caption', type: 'string' }),
    defineField({ name: 'image', title: 'Image', type: 'imageWithAlt' }),
  ],
  preview: { select: { title: 'value', subtitle: 'label', media: 'image' } },
});
