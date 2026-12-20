import { defineField, defineType } from 'sanity';

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'Meta title',
      description: 'Empty: the page title is used.',
      type: 'string',
    }),
    defineField({ name: 'metaDescription', title: 'Meta description', type: 'string' }),
    defineField({
      name: 'ogImage',
      title: 'OG image',
      description: 'Social sharing picture, 1200×630.',
      type: 'imageWithAlt',
    }),
    defineField({
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      description: 'Empty: the page itself. To override, enter a relative path or a full URL.',
      validation: (Rule) => Rule.uri({ allowRelative: true, scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'follow',
      title: 'Follow',
      type: 'string',
      options: {
        list: [
          { title: 'Follow', value: 'follow' },
          { title: 'No Follow', value: 'nofollow' },
        ],
        layout: 'radio',
      },
      initialValue: 'follow',
    }),
    defineField({
      name: 'index',
      title: 'Indexing',
      type: 'string',
      options: {
        list: [
          { title: 'Index', value: 'index' },
          { title: 'No Index', value: 'noindex' },
        ],
        layout: 'radio',
      },
      initialValue: 'index',
    }),
  ],
});
