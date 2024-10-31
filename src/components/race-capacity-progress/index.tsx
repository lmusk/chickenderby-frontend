import React, { useMemo } from 'react';
import './styles.css';

export function RaceCapacityProgress({
  race,
}: {
  race: any,
}) {
  const currentCapacity = useMemo(() => race.currentCapacity, [race]);
  const capacity = useMemo(() => race.maxCapacity, [race]);

  return (
    <div className="capacity-container">
      {/* <ChickenIcon /> */}
      <div className="capacity-text">{`${currentCapacity} / ${capacity}`}</div>
      <div className="capacity-progress">
        <div className="capacity-progress-bar-wrap">
          <div
            className="capacity-progress-bar"
            style={{
              width: `${(currentCapacity / capacity) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
