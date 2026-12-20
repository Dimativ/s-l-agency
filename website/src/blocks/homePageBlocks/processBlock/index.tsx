import type { FC } from 'react';

import { SectionHeading } from '@/components/sectionHeading';
import { Typography } from '@/components/typography';
import { imageSource } from '@/sanity/image';
import type { HomePageBlock } from '@/sanity/types';

import styles from './processBlock.module.scss';
import { ProcessTrack } from './processTrack';

interface ProcessBlockProps {
  block: HomePageBlock<'processBlock'>;
}

export const ProcessBlock: FC<ProcessBlockProps> = ({ block }) => {
  const steps = (block.steps ?? []).map(({ image, ...step }) => ({
    ...step,
    image: imageSource(image),
  }));

  return (
    <section className={styles.process} data-tone="dark">
      <div className={styles.head}>
        <SectionHeading title={block.title} accent={block.titleAccent} />
        <Typography variant="label" className={styles.hint}>
          ← Drag →
        </Typography>
      </div>
      <ProcessTrack steps={steps} />
      {block.totalValue && (
        <Typography variant="label" as="p" className={styles.total}>
          {block.totalLabel} — <strong>{block.totalValue}</strong>
        </Typography>
      )}
    </section>
  );
};
