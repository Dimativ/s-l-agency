import type { FC } from 'react';

import { MailForm } from '@/components/mailForm';
import { SectionHeading } from '@/components/sectionHeading';
import { Typography } from '@/components/typography';
import type { HomePageBlock } from '@/sanity/types';

import styles from './contactBlock.module.scss';

interface ContactBlockProps {
  block: HomePageBlock<'contactBlock'>;
}

const FIELDS = [
  { name: 'Name', type: 'text', placeholder: 'Your name', autoComplete: 'name' },
  { name: 'Email', type: 'email', placeholder: 'you@company.com', autoComplete: 'email' },
  { name: 'Project', type: 'text', placeholder: 'What are we making?', autoComplete: 'off' },
];

export const ContactBlock: FC<ContactBlockProps> = ({ block }) => (
  <section id="contact" className={styles.contact} data-tone="dark">
    <div className={styles.head}>
      <SectionHeading title={block.title} accent={block.titleAccent} end={block.titleEnd} inline />
      {block.text && <Typography variant="body">{block.text}</Typography>}
    </div>
    <MailForm email={block.email} subject="New project" className={styles.form}>
      {FIELDS.map((field) => (
        <label key={field.name} className={styles.field}>
          <Typography variant="label">{field.name}</Typography>
          <input {...field} required className={styles.input} />
        </label>
      ))}
      <button type="submit" className={styles.submit}>
        <Typography variant="button">{block.buttonLabel}</Typography>
      </button>
    </MailForm>
    {block.topics && (
      <div className={styles.ticker}>
        <div className={styles.track}>
          {[false, true].map((isCopy) => (
            <ul key={String(isCopy)} className={styles.topics} aria-hidden={isCopy || undefined}>
              {block.topics?.map((topic) => (
                <li key={topic}>
                  <Typography variant="ticker">{topic}</Typography>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    )}
  </section>
);
