import type { ComponentType, FC } from 'react';

interface Block {
  _type: string;
  _key: string;
}

/** Block type → component. Each component types its own `block`; the renderer only knows `_type`. */
export type BlockRegistry = Record<string, ComponentType<{ block: never }>>;

interface BlockRendererProps {
  blocks: Block[] | null | undefined;
  /** The blocks this route can render, see ./registries. */
  registry: BlockRegistry;
}

export const BlockRenderer: FC<BlockRendererProps> = ({ blocks, registry }) =>
  blocks?.map((block) => {
    const Component = registry[block._type] as ComponentType<{ block: Block }> | undefined;
    return Component ? <Component key={block._key} block={block} /> : null;
  });
