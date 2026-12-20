import { blockContent } from './blockContent';
import { cta } from './cta';
import { faqItem } from './faqItem';
import { imageWithAlt } from './imageWithAlt';
import { link } from './link';
import { optionalLink } from './optionalLink';
import { processStep } from './processStep';
import { review } from './review';
import { servicePoint } from './servicePoint';
import { serviceRow } from './serviceRow';
import { showreel } from './showreel';
import { social } from './social';
import { socialRow } from './socialRow';
import { workProject } from './workProject';
import { workStat } from './workStat';

export const objectsUnion = [
  imageWithAlt,
  social,
  cta,
  link,
  optionalLink,
  blockContent,
  showreel,
  workProject,
  workStat,
  servicePoint,
  serviceRow,
  processStep,
  review,
  faqItem,
  socialRow,
];
