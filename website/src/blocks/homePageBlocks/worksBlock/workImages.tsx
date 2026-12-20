'use client';

import Image from 'next/image';
import { type CSSProperties, type FC, useState } from 'react';

import styles from './worksBlock.module.scss';

interface WorkImagesProps {
  images: { src: string; alt: string; style?: CSSProperties }[];
  sizes: string;
}

export const WorkImages: FC<WorkImagesProps> = ({ images, sizes }) => {
  const [current, setCurrent] = useState(0);
  const image = images[current] ?? images[0];
  if (!image) return null;

  return (
    <>
      <Image
        fill
        className={styles.image}
        src={image.src}
        alt={image.alt}
        style={image.style}
        sizes={sizes}
      />
      {images.length > 1 && (
        <div className={styles.switches}>
          {images.map(({ src }, index) => (
            <button
              key={src}
              type="button"
              className={styles.switch}
              aria-label={`Show image ${index + 1}`}
              aria-current={index === current || undefined}
              onClick={() => setCurrent(index)}
            />
          ))}
        </div>
      )}
    </>
  );
};
