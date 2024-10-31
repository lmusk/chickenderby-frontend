import React, { useState } from 'react';

import './style.css';
import ContentLoader from 'react-content-loader';
import { useIntersection } from 'src/utils/userIntersection';

export function HomeGif({ src }: { src }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const { isIntersecting, intersectionRef } = useIntersection();

  return (
    <div ref={intersectionRef} className="home-gif">
      {!isLoaded && (
        <ContentLoader viewBox="0 0 540 278" gradientRatio={1.2} backgroundColor="#d6d6d6">
          <rect x="0" y="0" rx="0" ry="0" width="540" height="278" />
        </ContentLoader>

      )}
      {isIntersecting && (
        <img className={isLoaded ? '' : 'absolute'} src={src} alt="" onLoad={() => setIsLoaded(true)} />
      )}
    </div>
  );
}
