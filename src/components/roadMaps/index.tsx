/* eslint-disable react/jsx-props-no-spreading */
import React, {
  useEffect, useMemo, useRef, useState,
} from 'react';
import ContentLoader from 'react-content-loader';
import { IRoadMap } from 'src/models';
import { useIntersection } from 'src/utils/userIntersection';
import { useDraggable } from 'react-use-draggable-scroll';
import { IMAGES_URL } from 'src/constant/images';
import { RoadMapItem } from './roadMapItem';

import './style.css';
import { RoadMapSkeleton } from './roadMapSkeleton';

export function RoadMaps({ roadMaps }: { roadMaps: Array<IRoadMap> }) {
  const { intersectionRef, isIntersecting } = useIntersection();

  const ref = useRef<HTMLDivElement>() as React.MutableRefObject<HTMLInputElement>;
  const scrollRef = useRef<HTMLDivElement>() as React.MutableRefObject<HTMLInputElement>;
  const { events } = useDraggable(ref); // Now we pass the reference to the useDraggable hook:
  let preventEvent = false;

  const [itemWidth] = useState(290);
  const [scrollWidth] = useState(150);
  const [width, setWidth] = useState(0);
  const unlockedCount = useMemo(() => roadMaps.filter((item) => !item.isLocked).length, [roadMaps]);
  const totalCount = useMemo(() => roadMaps.length, [roadMaps]);
  const scrollRatio = useMemo(() => (width ? scrollWidth / width : 0), [width, scrollWidth]);
  const scrollContentWidth = useMemo(() => scrollRatio * totalCount * itemWidth, [scrollRatio, totalCount, itemWidth]);

  const onScrollContent = (e) => {
    if (preventEvent) {
      preventEvent = false;
      return;
    }

    if (scrollRef.current && scrollRatio) {
      preventEvent = true;
      scrollRef.current.scrollLeft = e.currentTarget.scrollLeft * scrollRatio;
    }
  };
  const onScrollScrollBar = (e) => {
    if (preventEvent) {
      preventEvent = false;
      return;
    }

    if (ref.current && scrollRatio) {
      preventEvent = true;
      ref.current.scrollLeft = e.currentTarget.scrollLeft / scrollRatio;
    }
  };

  const onResize = () => {
    setWidth(ref.current?.clientWidth || 0);
  };

  const scrollToLastUnlocked = () => {
    const scrollLeft = itemWidth * unlockedCount - itemWidth / 2 - width / 2;

    if (scrollLeft <= 0) {
      return;
    }

    ref.current.scrollLeft = scrollLeft;
    scrollRef.current.scrollLeft = scrollLeft * scrollRatio;
  };

  useEffect(() => {
    if (unlockedCount > 0) {
      scrollToLastUnlocked();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unlockedCount]);

  useEffect(() => {
    setWidth(ref.current?.clientWidth || 0);
  }, [ref]);

  useEffect(() => {
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
    };
  });

  return (
    <div id="roadmap" className="road-maps" ref={intersectionRef}>
      <div className="road-maps-container">
        <h1 className="road-maps-title">The road ahead</h1>
        <p className="road-maps-unlocked-count">
          {totalCount && isIntersecting ? (
            <>
              <i className="fa fa-unlock" />
              {' '}
              {unlockedCount}
              {' '}
              /
              {' '}
              {totalCount}
              {' Unlocked'}
            </>
          ) : (
            <ContentLoader viewBox="0 0 140 20" width={140} gradientRatio={1.2} backgroundColor="#d6d6d6">
              <rect x="0" y="0" rx="3" ry="3" width="140" height="20" />
            </ContentLoader>
          )}
        </p>
        <div
          className="road-maps-content"
          ref={ref}
          onScroll={onScrollContent}
          {...events}
        >
          {roadMaps.length ? roadMaps.map((item) => <RoadMapItem roadMap={item} key={item.id} />) : (
            <>
              <RoadMapSkeleton />
              <RoadMapSkeleton />
              <RoadMapSkeleton />
              <RoadMapSkeleton />
              <RoadMapSkeleton />
              <RoadMapSkeleton />
              <RoadMapSkeleton />
              <RoadMapSkeleton />
            </>
          )}
        </div>
        <div
          className="road-maps-scroll"
          ref={scrollRef}
          onScroll={onScrollScrollBar}
        >
          <div style={{
            height: 1,
            width: scrollContentWidth,
          }}
          />
        </div>
        <img className="cross_arrow" src={IMAGES_URL.CROSS_ARROW} alt="" />
      </div>

    </div>
  );
}
