'use client';

import { type FC, type ReactNode, useEffect, useRef, useState } from 'react';

interface InViewProps {
  className?: string;
  children: ReactNode;
}

/** Sets `data-rise="on"` the first time it is scrolled into view. */
export const InView: FC<InViewProps> = ({ className, children }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [isSeen, setIsSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setIsSeen(true);
        observer.disconnect();
      },
      // a little above the bottom edge, where the eye already is
      { rootMargin: '0px 0px -12% 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={className} data-rise={isSeen ? 'on' : undefined}>
      {children}
    </span>
  );
};
