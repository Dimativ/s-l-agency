import Link from 'next/link';
import type { FC } from 'react';

import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { RollText } from '@/components/rollText';
import { SmartLink } from '@/components/smartLink';
import { Typography } from '@/components/typography';
import type { HeaderQueryResult } from '@/sanity/sanity.types';

import styles from './header.module.scss';
import { HeaderMenu } from './headerMenu';
import { HeaderShell } from './headerShell';

interface HeaderProps {
  header: HeaderQueryResult;
  orgName: string;
}

export const Header: FC<HeaderProps> = ({ header, orgName }) => {
  const { rating, items, cta } = header ?? {};

  return (
    <HeaderShell>
      <div className={styles.row}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            {orgName}
          </Link>
          {rating?.value && rating.href && (
            <SmartLink href={rating.href} className={styles.rating}>
              <Typography variant="nav" className={styles.ratingText}>
                {rating.value} <Icon name="star" className={styles.star} />{' '}
                <span className={styles.fullLabel}>{rating.label} </span>
                <span className={styles.shortLabel}>{rating.shortLabel || rating.label}</span>
                <Icon name="arrow" />
              </Typography>
            </SmartLink>
          )}
        </div>
        <div className={styles.navigation}>
          {items && (
            <nav aria-label="Main">
              <ul className={styles.links}>
                {items.map(({ _key, label, href }) => (
                  <li key={_key}>
                    <SmartLink href={href ?? '/'} data-roll>
                      <Typography variant="nav">
                        <RollText variant="slide">{label}</RollText>
                      </Typography>
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <Button link={cta} variant="outline" className={styles.cta} />
        </div>
        <HeaderMenu items={items ?? []} cta={cta} />
      </div>
    </HeaderShell>
  );
};
