import { PortableText } from 'next-sanity';
import type { FC } from 'react';

import { Accent } from '@/components/accent';
import { Button } from '@/components/button';
import { DrawnText } from '@/components/drawnText';
import { RiseText, letterCount } from '@/components/riseText';
import { Showreel } from '@/components/showreel';
import { Typography } from '@/components/typography';
import { imageSource } from '@/sanity/image';
import type { HomePageBlock } from '@/sanity/types';

import styles from './homeHeroBlock.module.scss';

interface HomeHeroBlockProps {
  block: HomePageBlock<'homeHeroBlock'>;
}

export const HomeHeroBlock: FC<HomeHeroBlockProps> = ({ block }) => {
  const { titleTop, titleBottom, titleAccent, lead, primaryLink, secondaryLink, showreel } = block;
  const poster = imageSource(showreel?.poster);

  return (
    <section className={styles.hero}>
      <Typography
        variant="h1"
        className={styles.title}
        label={[titleTop, titleBottom, titleAccent].filter(Boolean).join(' ')}
      >
        {/* on the first screen, so it starts with the page */}
        <span data-rise="on">
          <RiseText>{titleTop}</RiseText>
        </span>{' '}
        <span className={styles.titleBottom}>
          {titleBottom && (
            <span data-rise="on">
              <RiseText after={letterCount(titleTop)}>{titleBottom}</RiseText>{' '}
            </span>
          )}
          {titleAccent && (
            <Accent className={styles.titleAccent}>
              <DrawnText>{titleAccent}</DrawnText>
            </Accent>
          )}
        </span>
      </Typography>
      <div className={styles.details}>
        {lead && (
          <div className={styles.lead}>
            <PortableText
              value={lead}
              components={{
                block: ({ children }) => <Typography variant="lead">{children}</Typography>,
              }}
            />
          </div>
        )}
        {showreel && poster && (
          <Showreel
            className={styles.showreel}
            poster={{ ...poster, alt: showreel.poster?.alt ?? '' }}
            videoUrl={showreel.videoUrl}
            label={showreel.label}
            duration={showreel.duration}
          />
        )}
        <div className={styles.links}>
          <Button link={primaryLink} variant="solid" />
          <Button link={secondaryLink} variant="accent" />
        </div>
      </div>
    </section>
  );
};
