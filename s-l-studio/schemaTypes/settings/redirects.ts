import { defineArrayMember, defineField, defineType } from 'sanity';

export const redirects = defineType({
  name: 'redirects',
  title: 'Redirects',
  type: 'document',
  icon: () => '↪️',
  description: 'Applied at build time: a change appears on the site after a redeploy.',
  fields: [
    defineField({
      name: 'rows',
      title: 'Redirects',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'redirectRow',
          title: 'Redirect',
          fields: [
            defineField({
              name: 'from',
              title: 'From',
              description: 'Site path starting with a slash: /old-page/.',
              type: 'string',
              validation: (Rule) =>
                Rule.required().custom((value) =>
                  typeof value === 'string' && value.startsWith('/')
                    ? true
                    : 'Start the path with a slash',
                ),
            }),
            defineField({
              name: 'to',
              title: 'To',
              description: 'Site path or full URL.',
              type: 'string',
              validation: (Rule) =>
                Rule.required().custom((value) =>
                  typeof value === 'string' && (value.startsWith('/') || value.startsWith('http'))
                    ? true
                    : 'Enter a path starting with a slash or a full URL',
                ),
            }),
            defineField({
              name: 'permanent',
              title: 'Permanent (301)',
              description: 'Off: temporary 307.',
              type: 'boolean',
              initialValue: true,
            }),
            defineField({ name: 'enabled', title: 'Enabled', type: 'boolean', initialValue: true }),
          ],
          preview: {
            select: { from: 'from', to: 'to', permanent: 'permanent', enabled: 'enabled' },
            prepare({ from, to, permanent, enabled }) {
              return {
                title: `${from ?? '—'} → ${to ?? '—'}`,
                subtitle: `${permanent === false ? '307' : '301'}${
                  enabled === false ? ' · disabled' : ''
                }`,
              };
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Redirects' };
    },
  },
});
