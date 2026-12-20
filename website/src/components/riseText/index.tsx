import { type CSSProperties, type FC, Fragment } from 'react';

import styles from './riseText.module.scss';

interface RiseTextProps {
  children: string | null | undefined;
  /** How many letters of the same heading come before, so that the wave runs on. */
  after?: number;
}

/** How many letters RiseText makes of a text. */
export const letterCount = (text: string | null | undefined) =>
  [...(text ?? '').replaceAll(' ', '')].length;

/**
 * Text whose letters rise one after another from behind the lower edge of their word, once an
 * ancestor has `data-rise="on"` (see InView). It is split into letters, so name the heading around
 * it with `label`.
 */
export const RiseText: FC<RiseTextProps> = ({ children, after = 0 }) => {
  if (!children) return null;
  let position = after;

  return children.split(' ').map((word, wordIndex) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: the words of one string never reorder
    <Fragment key={wordIndex}>
      {wordIndex > 0 && ' '}
      <span className={styles.word}>
        {[...word].map((letter, index) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: nor do its letters
            key={index}
            className={styles.letter}
            style={{ '--index': position++ } as CSSProperties}
          >
            {letter}
          </span>
        ))}
      </span>
    </Fragment>
  ));
};
