'use client';

import clsx from 'clsx';
import { type FC, useId, useState } from 'react';

import { Typography } from '@/components/typography';

import styles from './accordion.module.scss';

interface AccordionItem {
  key: string;
  title: string | null;
  /** An item without a body is listed but has nothing to open. */
  body: string | null;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

/** The first item starts open; any number can be open at once. */
export const Accordion: FC<AccordionProps> = ({ items, className }) => {
  const id = useId();
  const [open, setOpen] = useState<ReadonlySet<string>>(
    () =>
      new Set(
        items
          .filter(({ body }) => body)
          .slice(0, 1)
          .map(({ key }) => key),
      ),
  );

  const toggle = (key: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(key)) next.add(key);
      return next;
    });

  return (
    <div className={className}>
      {items.map(({ key, title, body }) => {
        const isOpen = open.has(key);
        return (
          <div key={key} className={clsx(styles.item, isOpen && styles.open)}>
            <Typography variant="h4" as="h3">
              {body ? (
                <button
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={`${id}-${key}`}
                  onClick={() => toggle(key)}
                >
                  {title}
                  <span aria-hidden="true" className={styles.sign} />
                </button>
              ) : (
                title
              )}
            </Typography>
            {body && (
              <div id={`${id}-${key}`} className={styles.panel}>
                <div className={styles.inner}>
                  <Typography variant="body" className={styles.body}>
                    {body}
                  </Typography>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
