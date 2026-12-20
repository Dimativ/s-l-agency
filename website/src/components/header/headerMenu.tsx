'use client';

import clsx from 'clsx';
import { type CSSProperties, type FC, useEffect, useRef, useState } from 'react';

import { Icon } from '@/components/icon';
import { SmartLink } from '@/components/smartLink';
import { Typography } from '@/components/typography';
import type { HeaderQueryResult } from '@/sanity/sanity.types';

import styles from './header.module.scss';

type HeaderData = NonNullable<HeaderQueryResult>;

interface HeaderMenuProps {
  items: NonNullable<HeaderData['items']>;
  cta: HeaderData['cta'] | undefined;
}

/** The menu button and drawer of narrow screens; CSS hides both on wide ones. */
export const HeaderMenu: FC<HeaderMenuProps> = ({ items, cta }) => {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    const onFocusIn = (event: FocusEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('focusin', onFocusIn);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('focusin', onFocusIn);
    };
  }, [isOpen]);

  return (
    <div ref={rootRef} className={clsx(styles.menu, isOpen && styles.open)}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.menuButton}
        aria-expanded={isOpen}
        aria-controls="header-menu"
        aria-label={isOpen ? 'Close menu' : 'Menu'}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Typography variant="nav" className={styles.menuLabel}>
          Menu
        </Typography>
        <Icon name="close" className={styles.menuClose} />
      </button>
      {/* globals.css stops the page from scrolling while data-menu-open is present; inert keeps the
          closed drawer, which stays rendered to slide away, out of reach */}
      <div
        id="header-menu"
        className={styles.panel}
        inert={!isOpen}
        data-menu-open={isOpen || undefined}
      >
        {/* a pointer shortcut only: the button and Escape close the menu too */}
        <div aria-hidden="true" className={styles.overlay} onClick={close} />
        <div className={styles.drawer}>
          <nav aria-label="Main" className={styles.panelContent}>
            <ul className={styles.panelLinks}>
              {items.map(({ _key, label, href }, index) => (
                <li key={_key} style={{ '--index': index } as CSSProperties}>
                  <SmartLink href={href ?? '/'} className={styles.panelLink} onClick={close}>
                    <Typography variant="menu">{label}</Typography>
                  </SmartLink>
                </li>
              ))}
            </ul>
            {cta?.label && cta.href && (
              <SmartLink href={cta.href} className={styles.panelCta} onClick={close}>
                <Typography variant="menu">
                  {cta.label}
                  <Icon name="arrow" />
                </Typography>
              </SmartLink>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
};
