import clsx from 'clsx';
import type { FC } from 'react';

import { GlyphText } from '@/components/glyphText';
import { SmartLink } from '@/components/smartLink';
import { Typography } from '@/components/typography';

import styles from './button.module.scss';

interface ButtonProps {
  link: { label?: string | null; href?: string | null } | null | undefined;
  /** solid: white; outline: ink outline; accent: pink outline, for dark sections. */
  variant: 'solid' | 'outline' | 'accent';
  className?: string;
}

/** A CMS link that looks like a button. Renders nothing until the link has a label and address. */
export const Button: FC<ButtonProps> = ({ link, variant, className }) =>
  link?.label && link.href ? (
    <SmartLink href={link.href} className={clsx(styles.button, styles[variant], className)}>
      <Typography variant="button">
        <GlyphText>{link.label}</GlyphText>
      </Typography>
    </SmartLink>
  ) : null;
