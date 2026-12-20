import { ContactBlock } from '@/blocks/homePageBlocks/contactBlock';
import { FaqBlock } from '@/blocks/homePageBlocks/faqBlock';
import { HomeHeroBlock } from '@/blocks/homePageBlocks/homeHeroBlock';
import { MarqueeBlock } from '@/blocks/homePageBlocks/marqueeBlock';
import { ProcessBlock } from '@/blocks/homePageBlocks/processBlock';
import { ServicesBlock } from '@/blocks/homePageBlocks/servicesBlock';
import { TestimonialsBlock } from '@/blocks/homePageBlocks/testimonialsBlock';
import { WorksBlock } from '@/blocks/homePageBlocks/worksBlock';

import type { BlockRegistry } from '..';

export const homeRegistry: BlockRegistry = {
  homeHeroBlock: HomeHeroBlock,
  marqueeBlock: MarqueeBlock,
  worksBlock: WorksBlock,
  servicesBlock: ServicesBlock,
  processBlock: ProcessBlock,
  testimonialsBlock: TestimonialsBlock,
  faqBlock: FaqBlock,
  contactBlock: ContactBlock,
};
