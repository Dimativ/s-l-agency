import type { FC } from 'react';

import { CursorLabel } from '@/components/cursorLabel';
import { Icon } from '@/components/icon';
import { MailForm } from '@/components/mailForm';
import { RollText } from '@/components/rollText';
import { SmartLink } from '@/components/smartLink';
import { Typography } from '@/components/typography';
import type { FooterQueryResult } from '@/sanity/sanity.types';

import styles from './footer.module.scss';

interface FooterProps {
  footer: FooterQueryResult;
  orgName: string;
}

// enough repeats of the wordmark to fill a wide screen; the animation moves by one half
const WORDMARKS = ['a', 'b', 'c', 'd'];

export const Footer: FC<FooterProps> = ({ footer, orgName }) => {
  if (!footer) return null;
  const { socials, links, details, wordmark } = footer;

  return (
    <footer>
      {socials && (
        <CursorLabel>
          <ul className={styles.socials} data-tone="dark">
            {socials.map(({ _key, prefix, label, href }) => (
              <li key={_key} data-cursor="light" data-cursor-label={label}>
                <SmartLink href={href ?? '/'} className={styles.social}>
                  <Typography variant="label" className={styles.prefix}>
                    {prefix}
                  </Typography>
                  <Typography variant="rowTitle" className={styles.socialName}>
                    {label}
                  </Typography>
                  <Icon name="arrow" className={styles.arrow} />
                </SmartLink>
              </li>
            ))}
          </ul>
        </CursorLabel>
      )}
      <div className={styles.columns}>
        <div className={styles.brand}>
          <p className={styles.logo}>{orgName}</p>
          <Typography variant="body">{footer.description}</Typography>
        </div>
        <nav className={styles.nav} aria-label="Footer">
          <Typography variant="label" as="h2">
            {footer.navTitle}
          </Typography>
          <ul className={styles.links}>
            {links?.map(({ _key, label, href }) => (
              <li key={_key}>
                <SmartLink href={href ?? '/'} data-roll>
                  <Typography variant="nav" className={styles.navLink}>
                    <RollText variant="slide">{label}</RollText>
                  </Typography>
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.newsletter}>
          <Typography variant="label" as="h2">
            {footer.newsletterTitle}
          </Typography>
          <Typography variant="body" className={styles.medium}>
            {footer.newsletterText}
          </Typography>
          <MailForm email={footer.email} subject="Subscribe me" className={styles.form}>
            <label className={styles.field}>
              <Typography variant="label">Email</Typography>
              <input
                type="email"
                name="Email"
                placeholder="you@company.com"
                autoComplete="email"
                required
                className={styles.input}
              />
            </label>
            <button type="submit" className={styles.join}>
              <Typography variant="button">{footer.newsletterButton}</Typography>
            </button>
          </MailForm>
        </div>
        <div className={styles.details}>
          <Typography variant="label" as="h2">
            {footer.detailsTitle}
          </Typography>
          <ul>
            {details?.map((detail) => (
              <li key={detail}>
                <Typography variant="body" className={styles.medium}>
                  {detail.includes('@') ? (
                    <a href={`mailto:${detail}`} data-roll>
                      <RollText variant="slide">{detail}</RollText>
                    </a>
                  ) : (
                    detail
                  )}
                </Typography>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {wordmark && (
        <div aria-hidden="true" className={styles.wordmark}>
          <div className={styles.track}>
            {WORDMARKS.map((id) => (
              <span key={id}>
                {wordmark} <span className={styles.slash}>/</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </footer>
  );
};
