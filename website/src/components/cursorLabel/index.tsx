'use client';

import clsx from 'clsx';
import { type FC, type PointerEvent, type ReactNode, useEffect, useRef, useState } from 'react';

import { Typography } from '@/components/typography';

import styles from './cursorLabel.module.scss';

type Tone = 'dark' | 'light';

interface CursorLabelProps {
  /** Used where a descendant has no `data-cursor-label` of its own. */
  label?: string;
  children: ReactNode;
}

// how long the circle takes to cover most of the way to the pointer, in ms: more is softer
const LAG = 120;

/**
 * Replaces the mouse cursor with a round label over the descendants that carry
 * `data-cursor="dark"` (a dark circle, for light backgrounds) or `"light"`. The circle trails the
 * pointer softly. `data-cursor-label` gives a descendant its own text. Touch and keyboard are unaffected.
 */
export const CursorLabel: FC<CursorLabelProps> = ({ label = '', children }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const isOver = useRef(false);
  const frame = useRef(0);
  const [isShown, setIsShown] = useState(false);
  const [tone, setTone] = useState<Tone>('dark');
  const [text, setText] = useState(label);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const start = () => {
    // appears where the pointer is rather than flying in from where it was last seen
    let { x, y } = pointer.current;
    let last = performance.now();
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = (now: number) => {
      const target = pointer.current;
      // looked up every frame: scrolling moves the rows under a resting mouse
      const row = document.elementFromPoint(target.x, target.y)?.closest('[data-cursor]');
      const isInside = isOver.current && Boolean(row && rootRef.current?.contains(row));

      // the same speed at any refresh rate
      const step = isReduced ? 1 : 1 - Math.exp(-(now - last) / LAG);
      last = now;
      x += (target.x - x) * step;
      y += (target.y - y) * step;
      if (circleRef.current) circleRef.current.style.translate = `${x}px ${y}px`;

      setIsShown(isInside);
      // both stay as they were while the circle shrinks away
      if (isInside) {
        setTone(row?.getAttribute('data-cursor') === 'light' ? 'light' : 'dark');
        setText(row?.getAttribute('data-cursor-label') ?? label);
      }
      frame.current = isInside ? requestAnimationFrame(tick) : 0;
    };
    frame.current = requestAnimationFrame(tick);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    pointer.current = { x: event.clientX, y: event.clientY };
    isOver.current = true;
    if (!frame.current) start();
  };

  return (
    <div
      ref={rootRef}
      className={styles.root}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        isOver.current = false;
      }}
    >
      {children}
      <div ref={circleRef} aria-hidden="true" className={styles.follower}>
        <div
          className={clsx(styles.circle, tone === 'light' && styles.light, isShown && styles.shown)}
        >
          {/* a new element for a new text, so that it fades in */}
          <Typography key={text} variant="label" className={styles.text}>
            {text}
          </Typography>
        </div>
      </div>
    </div>
  );
};
