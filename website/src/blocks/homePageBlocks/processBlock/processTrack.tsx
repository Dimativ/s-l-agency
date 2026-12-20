'use client';

import clsx from 'clsx';
import Image from 'next/image';
import { type CSSProperties, type FC, type PointerEvent, useRef, useState } from 'react';

import { Typography } from '@/components/typography';

import styles from './processBlock.module.scss';

interface Step {
  _key: string;
  title: string | null;
  text: string | null;
  outputs: string | null;
  duration: string | null;
  image: { src: string; style?: CSSProperties } | null;
}

// a press that travels further than this is a drag, not a click
const DRAG_THRESHOLD = 5;

export const ProcessTrack: FC<{ steps: Step[] }> = ({ steps }) => {
  const [active, setActive] = useState(0);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  // touch screens scroll the track natively
  const onPointerDown = (event: PointerEvent<HTMLOListElement>) => {
    if (event.pointerType !== 'mouse') return;
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, moved: false };
  };
  const onPointerMove = (event: PointerEvent<HTMLOListElement>) => {
    const start = drag.current;
    if (!start || !(event.buttons & 1)) return;
    const distance = event.clientX - start.x;
    if (Math.abs(distance) > DRAG_THRESHOLD) start.moved = true;
    if (start.moved) event.currentTarget.scrollLeft = start.left - distance;
  };

  return (
    <ol
      className={styles.track}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onClickCapture={(event) => {
        if (drag.current?.moved) event.stopPropagation();
        drag.current = null;
      }}
    >
      {steps.map((step, index) => {
        const isActive = index === active;
        return (
          <li
            key={step._key}
            className={clsx(styles.step, isActive && styles.active, step.image && styles.withImage)}
          >
            {isActive && step.image && (
              <Image
                fill
                draggable={false}
                className={styles.image}
                src={step.image.src}
                style={step.image.style}
                alt=""
                sizes="680px"
              />
            )}
            <Typography variant="figure" className={styles.number}>
              {String(index + 1).padStart(2, '0')}
            </Typography>
            {isActive && step.duration && (
              <Typography variant="label" className={styles.duration}>
                {step.duration}
              </Typography>
            )}
            <div className={styles.body}>
              <Typography variant="h3">
                <button
                  type="button"
                  className={styles.open}
                  aria-expanded={isActive}
                  onClick={(event) => {
                    setActive(index);
                    event.currentTarget
                      .closest('li')
                      ?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
                  }}
                >
                  {step.title}
                </button>
              </Typography>
              {isActive && step.text && <Typography variant="body">{step.text}</Typography>}
              {isActive && step.outputs && (
                <Typography variant="label" className={styles.outputs}>
                  {step.outputs}
                </Typography>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
};
