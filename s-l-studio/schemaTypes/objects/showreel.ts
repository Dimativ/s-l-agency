import { defineField, defineType } from 'sanity';

export const showreel = defineType({
  name: 'showreel',
  title: 'Showreel',
  type: 'object',
  fields: [
    defineField({
      name: 'poster',
      title: 'Poster',
      description: 'Shown until the video is played.',
      type: 'imageWithAlt',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'video',
      title: 'Video',
      description: 'MP4 or WebM. Without it the site shows the poster without controls.',
      type: 'file',
      options: { accept: 'video/mp4,video/webm' },
    }),
    defineField({ name: 'label', title: 'Caption', type: 'string' }),
    defineField({
      name: 'duration',
      title: 'Duration',
      description: 'For example, 00:45.',
      type: 'string',
      validation: (Rule) => Rule.regex(/^\d{2}:\d{2}$/, { name: 'minutes:seconds' }),
    }),
  ],
  preview: {
    select: { title: 'label', subtitle: 'duration', media: 'poster' },
  },
});
