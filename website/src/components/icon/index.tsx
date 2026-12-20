import clsx from 'clsx';
import type { FC } from 'react';

import styles from './icon.module.scss';

export type IconName =
  | 'arrow'
  | 'star'
  | 'sparkle'
  | 'close'
  | 'play'
  | 'pause'
  | 'playFill'
  | 'pauseFill'
  | 'soundOn'
  | 'soundOff';

interface IconProps {
  name: IconName;
  className?: string;
}

/** A decorative icon in the colour of the text around it. Name the control it sits in. */
export const Icon: FC<IconProps> = ({ name, className }) => (
  <span aria-hidden="true" className={clsx(styles.icon, styles[name], className)} />
);
