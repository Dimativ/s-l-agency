import { contactBlock } from './contactBlock';
import { faqBlock } from './faqBlock';
import { homeHeroBlock } from './homeHeroBlock';
import { marqueeBlock } from './marqueeBlock';
import { processBlock } from './processBlock';
import { servicesBlock } from './servicesBlock';
import { testimonialsBlock } from './testimonialsBlock';
import { worksBlock } from './worksBlock';

export const homePageBlocksTypes = [
  { type: 'homeHeroBlock' },
  { type: 'marqueeBlock' },
  { type: 'worksBlock' },
  { type: 'servicesBlock' },
  { type: 'processBlock' },
  { type: 'testimonialsBlock' },
  { type: 'faqBlock' },
  { type: 'contactBlock' },
];

export const homePageBlocksUnion = [
  homeHeroBlock,
  marqueeBlock,
  worksBlock,
  servicesBlock,
  processBlock,
  testimonialsBlock,
  faqBlock,
  contactBlock,
];
