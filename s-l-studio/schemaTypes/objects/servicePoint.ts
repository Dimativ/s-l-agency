import { defineField, defineType } from 'sanity';

export const servicePoint = defineType({
  name: 'servicePoint',
  title: 'Service point',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'detail', title: 'Detail', type: 'string' }),
  ],
  preview: { select: { title: 'name', subtitle: 'detail' } },
});
