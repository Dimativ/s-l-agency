'use client';

import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { type FC, useEffect } from 'react';

/** Eases the mouse wheel over the whole page. Touch, keyboard and the scrollbar stay native. */
export const SmoothScroll: FC = () => {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      // the share of the way covered per frame at 60 fps: less is softer
      lerp: 0.1,
      // the open menu locks the page through CSS, which Lenis would scroll past
      prevent: () => Boolean(document.querySelector('[data-menu-open]')),
    });
    return () => lenis.destroy();
  }, []);

  return null;
};
