import clsx from 'clsx';
import type { FC } from 'react';

import { Accent } from '@/components/accent';
import { InView } from '@/components/inView';
import { RiseText, letterCount } from '@/components/riseText';
import { Typography } from '@/components/typography';

import styles from './sectionHeading.module.scss';

interface SectionHeadingProps {
  title: string | null | undefined;
  accent?: string | null;
  /** Text after the italic part, e.g. a full stop. */
  end?: string | null;
  /** The italic part follows on the same line instead of the next one. */
  inline?: boolean;
  className?: string;
}

export const SectionHeading: FC<SectionHeadingProps> = ({
  title,
  accent,
  end,
  inline,
  className,
}) => (
  <Typography
    variant="h2"
    className={className}
    label={[title, accent && `${accent}${end ?? ''}`].filter(Boolean).join(' ')}
  >
    <InView className={clsx(styles.lines, !inline && styles.stacked)}>
      <span>
        <RiseText>{title}</RiseText>
      </span>{' '}
      {accent && (
        <>
          <Accent>
            <RiseText after={letterCount(title)}>{accent}</RiseText>
          </Accent>
          <RiseText after={letterCount(title) + letterCount(accent)}>{end}</RiseText>
        </>
      )}
    </InView>
  </Typography>
);
