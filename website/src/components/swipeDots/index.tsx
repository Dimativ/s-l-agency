'use client';

import clsx from 'clsx';
import { type FC, type ReactNode, useRef, useState } from 'react';

import styles from './swipeDots.module.scss';

interface SwipeDotsProps {
  /** How many pages the scroller has. */
  pages: number;
  className?: string;
  children: ReactNode;
}

/** A scroller whose direct children are its pages; the square indicators show on mobile. */
export const SwipeDots: FC<SwipeDotsProps> = ({ pages, className, children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);

  return (
    <>
      <div
        ref={ref}
        className={clsx(styles.scroller, className)}
        onScroll={({ currentTarget: { scrollLeft, clientWidth } }) =>
          setPage(Math.round(scrollLeft / clientWidth))
        }
      >
        {children}
      </div>
      <div className={styles.dots}>
        {Array.from({ length: pages }, (_, index) => (
          <button
            // biome-ignore lint/suspicious/noArrayIndexKey: the dots are only a count
            key={index}
            type="button"
            className={styles.dot}
            aria-label={`Show page ${index + 1}`}
            aria-current={index === page || undefined}
            onClick={() =>
              ref.current?.scrollTo({ left: index * ref.current.clientWidth, behavior: 'smooth' })
            }
          />
        ))}
      </div>
    </>
  );
};
