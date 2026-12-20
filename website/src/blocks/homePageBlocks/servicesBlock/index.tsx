import clsx from 'clsx';
import type { CSSProperties, FC } from 'react';

import { CursorLabel } from '@/components/cursorLabel';
import { Icon } from '@/components/icon';
import { SectionHeading } from '@/components/sectionHeading';
import { SmartLink } from '@/components/smartLink';
import { Typography } from '@/components/typography';
import type { HomePageBlock } from '@/sanity/types';

import styles from './servicesBlock.module.scss';

interface ServicesBlockProps {
  block: HomePageBlock<'servicesBlock'>;
}

export const ServicesBlock: FC<ServicesBlockProps> = ({ block }) => (
  <section className={styles.services}>
    <div className={styles.head}>
      <SectionHeading title={block.title} accent={block.titleAccent} />
      {block.note && (
        <Typography variant="label" className={styles.note}>
          {block.note}
        </Typography>
      )}
    </div>
    <CursorLabel label={block.cursorLabel || 'View all'}>
      <ul
        className={styles.list}
        style={{ '--count': block.services?.length ?? 0 } as CSSProperties}
      >
        {block.services?.map(({ _key, title, description, points, href, tone }, index) => (
          <li
            key={_key}
            style={{ '--index': index } as CSSProperties}
            className={clsx(styles.row, tone === 'light' && styles.inverted)}
            // the circle contrasts with the row; a row that leads nowhere keeps the usual cursor
            data-cursor={href ? (tone === 'light' ? 'light' : 'dark') : undefined}
          >
            <div className={styles.content}>
              <Typography variant="h3" className={styles.title}>
                {title}
              </Typography>
              {description && (
                <Typography variant="body" className={styles.description}>
                  {description}
                </Typography>
              )}
              {points && (
                <dl className={styles.points}>
                  {points.map((point) => (
                    <div key={point._key} className={styles.point}>
                      <Typography variant="label" as="dt">
                        {point.name}
                      </Typography>
                      <Typography variant="caption" as="dd" className={styles.detail}>
                        {point.detail}
                      </Typography>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            {href && (
              <SmartLink href={href} className={styles.arrow}>
                <Icon name="arrow" />
                <span className="visually-hidden">{title}</span>
              </SmartLink>
            )}
          </li>
        ))}
      </ul>
    </CursorLabel>
  </section>
);
