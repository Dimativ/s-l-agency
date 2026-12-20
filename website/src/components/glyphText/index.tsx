import { type FC, Fragment } from 'react';

import { Icon, type IconName } from '@/components/icon';

// the web version of Inter lacks these characters, and iOS draws ↗ as an emoji
const GLYPHS: Record<string, IconName> = { '↗': 'arrow', '★': 'star', '✦': 'sparkle' };

interface GlyphTextProps {
  children: string | null | undefined;
}

/** Text from the CMS with ↗, ★ and ✦ drawn as icons. */
export const GlyphText: FC<GlyphTextProps> = ({ children }) =>
  children?.split(/([↗★✦])/).map((part, index) => {
    const icon = GLYPHS[part];
    // biome-ignore lint/suspicious/noArrayIndexKey: the parts of one string never reorder
    return <Fragment key={index}>{icon ? <Icon name={icon} /> : part}</Fragment>;
  });
