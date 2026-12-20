import { type CSSProperties, type FC, useId } from 'react';

import styles from './drawnText.module.scss';
import { GLYPHS, STROKES, VIEW_BOX, WORD } from './ships';

/**
 * Draws a word when the page loads, every letter at once and each from its own middle. A copy of the
 * letter outlines is uncovered by lines growing both ways along the letters' strokes while the real
 * text stays transparent; then the copy is hidden and the text shows as usual. The strokes are laid
 * out by hand for «ships.», so any other word from the CMS simply shows.
 */
export const DrawnText: FC<{ children: string }> = ({ children }) => {
  const maskId = useId();
  if (children !== WORD) return children;

  return (
    <span className={styles.drawn}>
      <span className={styles.text}>{children}</span>
      <svg aria-hidden="true" className={styles.ink} viewBox={VIEW_BOX} preserveAspectRatio="none">
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-30" y="-20" width="320" height="150">
          {STROKES.map(([path, width]) => (
            <path
              key={path}
              className={styles.pen}
              d={path}
              pathLength="1"
              style={{ '--width': `${width}px` } as CSSProperties}
            />
          ))}
        </mask>
        <path d={GLYPHS} mask={`url(#${maskId})`} />
      </svg>
    </span>
  );
};
