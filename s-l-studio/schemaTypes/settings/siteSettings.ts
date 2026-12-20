import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: () => '⚙️',
  fields: [
    defineField({
      name: 'favicon',
      title: 'Favicon',
      type: 'image',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'primaryDomain',
      title: 'Primary domain',
      type: 'url',
      description: 'Base address for canonical links and structured data.',
      validation: (Rule) => Rule.required().uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'orgName',
      title: 'Organization name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'orgLegalName', title: 'Legal name', type: 'string' }),
    defineField({ name: 'orgDescription', title: 'Description', type: 'text', rows: 3 }),
    defineField({
      name: 'logo',
      title: 'Logo',
      description: 'For search engines. The logo on the site is the organization name as text.',
      type: 'imageWithAlt',
    }),
    defineField({ name: 'contactPhone', title: 'Phone', type: 'string' }),
    defineField({
      name: 'contactEmail',
      title: 'Email',
      type: 'string',
      validation: (Rule) => Rule.email(),
    }),
    defineField({ name: 'addressLocality', title: 'City', type: 'string' }),
    defineField({ name: 'address', title: 'Street address', type: 'string' }),
    defineField({ name: 'workingHours', title: 'Working hours', type: 'string' }),
    defineField({
      name: 'socials',
      title: 'Social networks',
      type: 'array',
      of: [{ type: 'social' }],
    }),
  ],
  preview: {
    select: { title: 'orgName', media: 'logo' },
    prepare({ title, media }) {
      return { title: title || 'Site settings', media };
    },
  },
});
