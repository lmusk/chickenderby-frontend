import React from 'react';
import { Group } from '@visx/group';
import { Tree } from '@visx/hierarchy';
import { HierarchyNode } from '@visx/hierarchy/lib/types';
import { GenealogyItem } from './genealogyItem';

export type LinkTypesProps = {
  data: HierarchyNode<any>,
  size: number,
  x: number,
  y: number
};

export function Genealogy({
  data,
  size,
  x,
  y,
}: LinkTypesProps) {
  const origin = { x, y };
  const nodeSize = size * 2 + size / 2;

  return (
    <Group top={0} left={0}>
      <Tree
        root={data}
        nodeSize={[nodeSize, nodeSize]}
        separation={() => 1}
      >
        {(tree) => (
          <Group top={origin.y} left={origin.x}>
            {tree.descendants().map((node, key) => <GenealogyItem key={node.data.id} node={node} size={size} />)}
          </Group>
        )}
      </Tree>
    </Group>
  );
}
