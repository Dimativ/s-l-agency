import { type FC, Fragment } from 'react';

import { GlyphText } from '@/components/glyphText';
import { Icon } from '@/components/icon';
import { Typography } from '@/components/typography';
import type { HomePageBlock } from '@/sanity/types';

import styles from './marqueeBlock.module.scss';

interface MarqueeBlockProps {
  block: HomePageBlock<'marqueeBlock'>;
}

// the animation moves by one copy; the others fill screens wider than the text
const COPIES = [0, 1, 2, 3];

export const MarqueeBlock: FC<MarqueeBlockProps> = ({ block: { items } }) => {
  if (!items?.length) return null;

  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        {COPIES.map((copy) => (
          <ul key={copy} className={styles.copy} aria-hidden={copy > 0 || undefined}>
            {items.map((item) => (
              <Fragment key={item}>
                <li>
                  <Typography variant="marquee">
                    <GlyphText>{item}</GlyphText>
                  </Typography>
                </li>
                <li aria-hidden="true" className={styles.separator}>
                  <Icon name="sparkle" />
                </li>
              </Fragment>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};
