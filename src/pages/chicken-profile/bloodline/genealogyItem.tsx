import { Group } from '@visx/group';
import { HierarchyPointNode } from '@visx/hierarchy/lib/types';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IMAGES_URL } from 'src/constant/images';
import { useThemeContext } from 'src/contexts/theme';

export function GenealogyItem({ node, size }: { node: HierarchyPointNode<any>, size: number }) {
  const { themeColors } = useThemeContext();
  const [showDetails, setShowDetails] = useState(false);

  let top = -node.y;
  const left = node.x - size / 2;
  top += size * node.depth;

  let childDiff = 0;

  if (node.children?.length) {
    const x1 = node.children[0].x;
    const x2 = node.children[1].x;
    childDiff = x2 - x1 - size;
  }

  return (
    <Group top={top} left={left}>
      <Link to={node.parent ? `/chicken-profile/${node.data.id}/summary` : '#'} target={node.parent ? '_blank' : '_self'} rel="noreferrer">
        <image
          href={node.data.image}
          width={size}
          height={size}
          onTouchStart={() => setShowDetails(true)}
          onTouchEnd={() => setShowDetails(false)}
          onMouseOver={() => setShowDetails(true)}
          onMouseLeave={() => setShowDetails(false)}
          style={{
            cursor: 'pointer',
          }}
        />
      </Link>
      {node.children?.length > 0 && <path d={`M -${childDiff / 2 - size / 2} -${size} l ${childDiff} 0`} stroke={themeColors.genealogyLine} strokeWidth={3} />}
      {node.children?.length > 0 && <path d={`M ${size / 2} -${size} l 0 ${size}`} stroke={themeColors.genealogyLine} strokeWidth={3} />}
      {node.children?.length > 0 && <image href={IMAGES_URL.SERUM} width={size / 2} height={size / 2} x={size / 4} y={-size - (size / 4)} />}
      {showDetails && (
        <Group top={size + 10} left={-60}>
          <rect width="200" height="80" fill={themeColors.modal} stroke={themeColors.boxLine} strokeWidth={2} />
          <Group left={1} top={1}>
            <rect width="198" height="30" fill={themeColors.box} />
            <text
              dx={100}
              dy={20}
              fontSize={14}
              fontFamily="Arial"
              textAnchor="middle"
              style={{ pointerEvents: 'none' }}
              fill={themeColors.text}
            >
              {node.data.name}
            </text>
          </Group>
          <Group top={30}>
            <text
              dx={10}
              dy={20}
              fontSize={14}
              fontFamily="Arial"
              textAnchor="left"
              style={{ pointerEvents: 'none' }}
              fill={themeColors.text}
            >
              {node.data.heritage}
            </text>
            <text
              dx={node.data.perfection === 100 ? 150 : 160}
              dy={20}
              fontSize={14}
              fontFamily="Arial"
              textAnchor="right"
              style={{ pointerEvents: 'none' }}
              fill={themeColors.text}
            >
              {node.data.perfection}
              %
            </text>
            <text
              dx={100}
              dy={40}
              fontSize={14}
              fontFamily="Arial"
              textAnchor="middle"
              style={{ pointerEvents: 'none' }}
              fill={themeColors.text}
            >
              {node.data.talent}
            </text>
          </Group>
        </Group>
      )}
    </Group>
  );
}
