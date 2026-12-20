import type { StructureResolver } from 'sanity/structure';

// Singletons: one document each, at a fixed id equal to the type name
const SINGLETONS = [
  { type: 'siteSettings', title: 'Site settings' },
  { type: 'redirects', title: 'Redirects' },
  { type: 'header', title: 'Header' },
  { type: 'footer', title: 'Footer' },
  { type: 'cookieBanner', title: 'Cookie banner' },
  { type: 'homePage', title: 'Home page' },
];

export const SINGLETON_TYPES = new Set(SINGLETONS.map(({ type }) => type));

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      ...SINGLETONS.map(({ type, title }) =>
        S.listItem()
          .title(title)
          .id(type)
          .schemaType(type)
          .child(S.document().schemaType(type).documentId(type).title(title)),
      ),
      ...S.documentTypeListItems().filter((item) => !SINGLETON_TYPES.has(item.getId() ?? '')),
    ]);
