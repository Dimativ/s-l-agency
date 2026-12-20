import { defineArrayMember, defineField, defineType } from 'sanity';

export const homeHeroBlock = defineType({
  name: 'homeHeroBlock',
  title: 'Hero',
  type: 'object',
  description: 'The first screen. The three title fields together are the H1 of the page.',
  fields: [
    defineField({
      name: 'titleTop',
      title: 'Title, first line',
      description: 'For example, «Design that sells.»',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleBottom',
      title: 'Title, second line',
      description: 'For example, «Code that».',
      type: 'string',
    }),
    defineField({
      name: 'titleAccent',
      title: 'Title, highlighted word',
      description: 'Ends the second line, in italics on pink. For example, «ships.»',
      type: 'string',
    }),
    defineField({
      name: 'lead',
      title: 'Lead',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{ title: 'Paragraph', value: 'normal' }],
          lists: [],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
            ],
            annotations: [],
          },
        }),
      ],
    }),
    defineField({ name: 'primaryLink', title: 'White button', type: 'link' }),
    defineField({ name: 'secondaryLink', title: 'Outlined button', type: 'link' }),
    defineField({ name: 'showreel', title: 'Showreel', type: 'showreel' }),
  ],
  preview: {
    select: { subtitle: 'titleTop', media: 'showreel.poster' },
    prepare({ subtitle, media }) {
      return { title: 'Hero', subtitle, media };
    },
  },
});
