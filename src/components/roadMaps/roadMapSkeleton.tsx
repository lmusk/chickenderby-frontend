import React from 'react';
import ContentLoader from 'react-content-loader';

export function RoadMapSkeleton() {
  return (
    <div className="road-map-container">
      <ContentLoader viewBox="0 0 270 350" width={270} gradientRatio={1.2} backgroundColor="#d6d6d6">
        <rect x="0" y="0" rx="20" ry="20" width="270" height="350" />
      </ContentLoader>
    </div>
  );
}
