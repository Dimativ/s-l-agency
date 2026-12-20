import Link from 'next/link';
import type { FC, MouseEventHandler, ReactNode } from 'react';

interface SmartLinkProps {
  href: string;
  className?: string;
  /** Makes RollText inside move on hover. */
  'data-roll'?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  children: ReactNode;
}

/** A link from the CMS: site paths and anchors stay in the app, full URLs open in a new tab. */
export const SmartLink: FC<SmartLinkProps> = ({ href, ...props }) =>
  href.startsWith('http') ? (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
  ) : (
    <Link href={href} {...props} />
  );
