import clsx from 'clsx';
import Image from 'next/image';
import type { FC } from 'react';

import { CountUp } from '@/components/countUp';
import { RollText } from '@/components/rollText';
import { SectionHeading } from '@/components/sectionHeading';
import { SmartLink } from '@/components/smartLink';
import { Typography } from '@/components/typography';
import { imageSource } from '@/sanity/image';
import type { HomePageBlock } from '@/sanity/types';

import { WorkImages } from './workImages';
import styles from './worksBlock.module.scss';

interface WorksBlockProps {
  block: HomePageBlock<'worksBlock'>;
}

const SIZES = '(max-width: 767px) 100vw, 50vw';

export const WorksBlock: FC<WorksBlockProps> = ({ block }) => {
  const { title, titleAccent, note, link, projects, stat, moreValue, moreLink } = block;
  const statImage = imageSource(stat?.image);

  return (
    <section id="work" className={styles.works} data-tone="dark">
      <div className={styles.head}>
        <SectionHeading title={title} accent={titleAccent} />
        <div className={styles.meta}>
          {note && (
            <Typography variant="label" className={styles.note}>
              {note}
            </Typography>
          )}
          {link?.href && (
            <SmartLink
              href={link.href}
              className={clsx(styles.underlined, styles.viewAll)}
              data-roll
            >
              <Typography variant="label">
                <RollText>{link.label}</RollText>
              </Typography>
            </SmartLink>
          )}
        </div>
      </div>
      <ul className={styles.grid}>
        {projects?.map((project) => {
          const images = (project.images ?? []).flatMap((image) => {
            const source = imageSource(image);
            return source ? [{ ...source, alt: image.alt ?? '' }] : [];
          });
          return (
            <li
              key={project._key}
              className={clsx(
                styles.card,
                styles.project,
                project.tone === 'dark' && styles.darkText,
              )}
              data-roll
            >
              <WorkImages images={images} sizes={SIZES} />
              <Typography variant="label" className={styles.category}>
                <RollText>{project.category}</RollText>
              </Typography>
              <div className={styles.text}>
                <Typography variant="h3">
                  {project.href ? (
                    <SmartLink href={project.href} className={styles.cover}>
                      <RollText>{project.title}</RollText>
                    </SmartLink>
                  ) : (
                    <RollText>{project.title}</RollText>
                  )}
                </Typography>
                {project.description && (
                  <Typography variant="body" className={styles.description}>
                    {project.description}
                  </Typography>
                )}
                {project.stack && (
                  <Typography variant="label" className={styles.stack}>
                    {project.stack}
                  </Typography>
                )}
              </div>
            </li>
          );
        })}
        {stat?.value && (
          <li className={clsx(styles.card, styles.stat, styles.darkText)}>
            {statImage && (
              <Image
                fill
                className={styles.image}
                src={statImage.src}
                style={statImage.style}
                alt={stat.image?.alt ?? ''}
                sizes={SIZES}
              />
            )}
            <Typography variant="label" className={styles.category}>
              {stat.label}
            </Typography>
            <div className={styles.text}>
              <Typography variant="rowTitle" as="p">
                <CountUp value={stat.value} />
              </Typography>
              <Typography variant="label">{stat.caption}</Typography>
            </div>
          </li>
        )}
        {moreLink?.href && (
          <li className={styles.more}>
            <SmartLink href={moreLink.href} className={styles.moreLink}>
              <Typography variant="figure" className={styles.moreValue}>
                {moreValue && <CountUp value={moreValue} />}
              </Typography>{' '}
              <Typography variant="label" className={styles.underlined}>
                {moreLink.label}
              </Typography>
            </SmartLink>
          </li>
        )}
      </ul>
    </section>
  );
};
