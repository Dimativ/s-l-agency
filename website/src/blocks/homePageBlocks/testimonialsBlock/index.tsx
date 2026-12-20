import type { FC } from 'react';

import { CountUp } from '@/components/countUp';
import { SectionHeading } from '@/components/sectionHeading';
import { SwipeDots } from '@/components/swipeDots';
import { Typography } from '@/components/typography';
import type { HomePageBlock } from '@/sanity/types';

import styles from './testimonialsBlock.module.scss';

interface TestimonialsBlockProps {
  block: HomePageBlock<'testimonialsBlock'>;
}

export const TestimonialsBlock: FC<TestimonialsBlockProps> = ({ block }) => {
  const { quote, quoteName, quoteRole, statValue, statCaption } = block;
  // the grid is drawn for three reviews: one beside the figure, two below
  const [first, second, third] = (block.reviews ?? []).map((review) => (
    <figure key={review._key} className={styles.review}>
      <Typography variant="h4" as="h3">
        {review.title}
      </Typography>
      <blockquote>
        <Typography variant="body" className={styles.reviewText}>
          {review.text}
        </Typography>
      </blockquote>
      {review.author && (
        <Typography variant="nav" as="figcaption">
          {review.author}
        </Typography>
      )}
    </figure>
  ));

  return (
    <section className={styles.testimonials}>
      <SectionHeading title={block.title} accent={block.titleAccent} className={styles.heading} />
      <SwipeDots pages={third ? 3 : 2} className={styles.grid}>
        <div className={styles.page}>
          {statValue && (
            <div className={styles.stat}>
              <Typography variant="figure">
                <CountUp value={statValue} />
              </Typography>
              <Typography variant="h4" as="p">
                {statCaption}
              </Typography>
            </div>
          )}
          {quote && (
            <figure className={styles.quote}>
              <blockquote>
                <Typography variant="quote" className={styles.quoteText}>
                  {quote}
                </Typography>
              </blockquote>
              <figcaption>
                <Typography variant="body" className={styles.name}>
                  {quoteName}
                </Typography>
                <Typography variant="label" className={styles.role}>
                  {quoteRole}
                </Typography>
              </figcaption>
            </figure>
          )}
        </div>
        <div className={styles.page}>
          {first}
          {second}
        </div>
        {third && <div className={styles.page}>{third}</div>}
      </SwipeDots>
    </section>
  );
};
