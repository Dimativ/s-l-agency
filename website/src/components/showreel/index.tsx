'use client';

import clsx from 'clsx';
import Image from 'next/image';
import { type CSSProperties, type FC, useRef, useState } from 'react';

import { Icon } from '@/components/icon';

import styles from './showreel.module.scss';

interface ShowreelProps {
  poster: { src: string; style?: CSSProperties; alt: string };
  /** Without it only the poster and caption show. */
  videoUrl?: string | null;
  label?: string | null;
  duration?: string | null;
  className?: string;
}

export const Showreel: FC<ShowreelProps> = ({ poster, videoUrl, label, duration, className }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      // rejected when the file fails to load; the poster then stays
      video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
    }
  };

  return (
    <div className={clsx(styles.showreel, className)}>
      {videoUrl && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.play}
            data-playing={isPlaying}
            aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
            onClick={togglePlay}
          >
            <Icon name={isPlaying ? 'pause' : 'play'} className={styles.smallIcon} />
            <Icon name={isPlaying ? 'pauseFill' : 'playFill'} className={styles.largeIcon} />
          </button>
          <button
            type="button"
            className={styles.sound}
            aria-label={isMuted ? 'Turn sound on' : 'Turn sound off'}
            onClick={() => setIsMuted(!isMuted)}
          >
            <Icon name={isMuted ? 'soundOff' : 'soundOn'} />
          </button>
        </div>
      )}
      <div className={styles.frame}>
        {videoUrl && (
          <video
            ref={videoRef}
            className={styles.media}
            src={videoUrl}
            muted={isMuted}
            playsInline
            preload="none"
            onPlay={() => setIsPlaying(true)}
            onPlaying={() => setHasStarted(true)}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={({ currentTarget: { currentTime, duration: total } }) =>
              setProgress(total ? currentTime / total : 0)
            }
          />
        )}
        {!hasStarted && (
          <Image
            fill
            preload
            className={styles.media}
            src={poster.src}
            alt={poster.alt}
            style={poster.style}
            sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 448px"
          />
        )}
      </div>
      <div className={styles.caption}>
        {label && <span className={styles.label}>{label}</span>}
        {duration && <span className={styles.duration}>({duration})</span>}
        <div
          aria-hidden="true"
          className={styles.progress}
          data-has-video={Boolean(videoUrl)}
          style={{ '--progress': progress } as CSSProperties}
        />
      </div>
    </div>
  );
};
