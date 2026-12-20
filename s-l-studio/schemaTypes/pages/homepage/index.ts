import { homePageBlocksUnion } from './blocks';
import { homePage } from './homePage';

export const homePageUnion = [homePage, ...homePageBlocksUnion];
