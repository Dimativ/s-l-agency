import clsx from 'clsx';
import type { FC, ReactNode } from 'react';

import styles from './accent.module.scss';

interface AccentProps {
  className?: string;
  children: ReactNode;
}

/** The serif italic word inside an `h1` or `h2` Typography: «What we do *best*». */
export const Accent: FC<AccentProps> = ({ className, children }) => (
  <span className={clsx(styles.accent, className)}>{children}</span>
);
