import clsx from 'clsx';
import type { ElementType, FC, ReactNode } from 'react';

import styles from './typography.module.scss';

export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'figure'
  | 'rowTitle'
  | 'ticker'
  | 'quote'
  | 'lead'
  | 'body'
  | 'nav'
  | 'menu'
  | 'label'
  | 'caption'
  | 'button'
  | 'marquee';

export type TypographyColor = 'inherit' | 'ink' | 'white' | 'accent';

// the element each variant renders unless `as` says otherwise
const DEFAULT_TAG: Record<TypographyVariant, ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  figure: 'span',
  rowTitle: 'span',
  ticker: 'span',
  quote: 'p',
  lead: 'p',
  body: 'p',
  nav: 'span',
  menu: 'span',
  label: 'span',
  caption: 'span',
  button: 'span',
  marquee: 'span',
};

interface TypographyProps {
  variant: TypographyVariant;
  /** Semantic element override, e.g. an h4-sized title that is really an `h3`. */
  as?: ElementType;
  color?: TypographyColor;
  className?: string;
  id?: string;
  /** Name for assistive technology, for text that is split into letters. */
  label?: string;
  children: ReactNode;
}

export const Typography: FC<TypographyProps> = ({
  variant,
  as,
  color = 'inherit',
  className,
  id,
  label,
  children,
}) => {
  const Tag = as ?? DEFAULT_TAG[variant];

  return (
    <Tag
      id={id}
      aria-label={label}
      className={clsx(styles[variant], styles[`color-${color}`], className)}
    >
      {children}
    </Tag>
  );
};
