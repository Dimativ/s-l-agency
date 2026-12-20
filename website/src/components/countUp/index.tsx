'use client';

import { type FC, useEffect, useRef, useState } from 'react';

import styles from './countUp.module.scss';

const DURATION = 1500;

/**
 * A figure from the CMS such as «+34%» that counts up from zero the first time it is scrolled into
 * view; the signs around the number stay. The server renders the final value.
 */
export const CountUp: FC<{ value: string }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const [, prefix, digits, suffix] = value.match(/^(\D*)(\d+(?:[.,]\d+)?)(.*)$/) ?? [];
    const element = ref.current;
    if (!element || !digits || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;

    const separator = digits.includes(',') ? ',' : '.';
    const decimals = digits.split(/[.,]/)[1]?.length ?? 0;
    const target = Number(digits.replace(',', '.'));
    const format = (count: number) =>
      `${prefix}${count.toFixed(decimals).replace('.', separator)}${suffix}`;

    let frame = 0;
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now;
      const progress = Math.min((now - start) / DURATION, 1);
      // fast at first, settling on the value
      setShown(progress < 1 ? format(target * (1 - (1 - progress) ** 3)) : value);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );

    setShown(format(0));
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setShown(value);
    };
  }, [value]);

  return (
    <span ref={ref} className={styles.countUp}>
      {/* keeps the final width, so nothing moves while counting, and is what gets read out */}
      <span className={styles.final}>{value}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
};
