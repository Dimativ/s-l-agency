import type { HomePageQueryResult } from './sanity.types';

type Blocks = NonNullable<NonNullable<HomePageQueryResult>['blocks']>;

/** A block of the home page as its query returns it. */
export type HomePageBlock<Type extends Blocks[number]['_type']> = Extract<
  Blocks[number],
  { _type: Type }
>;
