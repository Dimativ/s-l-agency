import { defineField, defineType } from 'sanity';

export const cta = defineType({
  name: 'cta',
  title: 'Button',
  type: 'object',
  fields: [
    defineField({
      name: 'variant',
      title: 'Variant',
      type: 'string',
      options: {
        list: [
          { title: 'Primary', value: 'button' },
          { title: 'Secondary', value: 'secondaryButton' },
        ],
        layout: 'radio',
      },
      initialValue: 'button',
    }),
    defineField({ name: 'text', title: 'Text', type: 'string' }),
    defineField({ name: 'link', title: 'Link', type: 'string' }),
  ],
  preview: {
    select: { title: 'text', variant: 'variant' },
    prepare({ title, variant }) {
      return {
        title: title || 'Button',
        subtitle: variant === 'secondaryButton' ? 'Secondary' : 'Primary',
      };
    },
  },
});
