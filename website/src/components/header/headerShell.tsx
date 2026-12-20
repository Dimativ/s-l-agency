'use client';

import { type FC, type ReactNode, useEffect, useState } from 'react';

import styles from './header.module.scss';

// smaller movements are trackpad jitter, not a change of direction
const THRESHOLD = 6;

/** The sticky header: it leaves when the page is scrolled down and returns on the way up. */
export const HeaderShell: FC<{ children: ReactNode }> = ({ children }) => {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const current = Math.max(window.scrollY, 0);
      if (Math.abs(current - last) < THRESHOLD) return;
      // near the top it always shows
      setIsHidden(current > last && current > 90);
      last = current;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={styles.header} data-hidden={isHidden || undefined}>
      {children}
    </header>
  );
};
