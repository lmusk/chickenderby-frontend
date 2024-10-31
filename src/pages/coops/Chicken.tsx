import React from 'react';
import type { DragSourceMonitor } from 'react-dnd';
import { useDrag } from 'react-dnd';
import { ChickenImg } from 'src/components/chickenImg';

export interface ChickenProps {
  chicken: string
}

export function Chicken({ chicken }) {
  const [{ opacity }, drag] = useDrag(
    () => ({
      type: 'chicken',
      item: chicken,
      collect: (monitor: DragSourceMonitor) => ({
        opacity: monitor.isDragging() ? 0.4 : 1,
      }),
    }),
    [chicken],
  );

  return (
    <div className="chicken" ref={drag} style={{ opacity }}>
      <ChickenImg src={chicken.clothingImage || chicken.image} size="auto" />
      <p>{chicken.name}</p>
    </div>
  );
}
