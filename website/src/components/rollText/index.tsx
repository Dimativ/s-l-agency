import clsx from 'clsx';
import { type CSSProperties, type FC, Fragment } from 'react';

import styles from './rollText.module.scss';

interface RollTextProps {
  children: string | null | undefined;
  /** flip: each letter turns over; slide: it leaves upwards and its copy comes in from below. */
  variant?: 'flip' | 'slide';
}

/**
 * Text whose letters move one after another while the nearest `data-roll` ancestor is hovered or
 * holds the keyboard focus. Words stay whole when the line wraps.
 */
export const RollText: FC<RollTextProps> = ({ children, variant = 'flip' }) => {
  if (!children) return null;
  let position = 0;
  // the last letter's number, at least 1 as the delays are divided by it
  const last = Math.max([...children.replaceAll(' ', '')].length - 1, 1);

  return (
    <>
      <span className="visually-hidden">{children}</span>
      <span aria-hidden="true" style={{ '--last': last } as CSSProperties}>
        {children.split(' ').map((word, wordIndex) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the words of one string never reorder
          <Fragment key={wordIndex}>
            {wordIndex > 0 && ' '}
            <span className={clsx(styles.word, styles[variant])}>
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
        ))}
      </span>
    </>
  );
};
