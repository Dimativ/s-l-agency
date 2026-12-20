import type { FC } from 'react';

import { Accordion } from '@/components/accordion';
import { SectionHeading } from '@/components/sectionHeading';
import type { HomePageBlock } from '@/sanity/types';

import styles from './faqBlock.module.scss';

interface FaqBlockProps {
  block: HomePageBlock<'faqBlock'>;
}

export const FaqBlock: FC<FaqBlockProps> = ({ block }) => (
  <section className={styles.faq} data-tone="dark">
    <SectionHeading title={block.title} accent={block.titleAccent} />
    <Accordion
      className={styles.list}
      items={(block.questions ?? []).map(({ _key, question, answer }) => ({
        key: _key,
        title: question,
        body: answer,
      }))}
    />
  </section>
);
