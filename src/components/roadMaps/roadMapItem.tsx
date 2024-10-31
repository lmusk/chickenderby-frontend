/* eslint-disable jsx-a11y/anchor-has-content */
import React from 'react';
import { IRoadMap } from 'src/models';
import { IMAGES_URL } from 'src/constant/images';
import ContentLoader from 'react-content-loader';
import { useIntersection } from 'src/utils/userIntersection';

export function RoadMapItem({ roadMap }: { roadMap: IRoadMap }) {
  const { intersectionRef, isIntersecting } = useIntersection();

  return (
    <div className={`road-map-container ${roadMap.isLocked ? 'locked' : ''}`} ref={intersectionRef}>
      {isIntersecting ? (
        <>
          {roadMap.link && !roadMap.isLocked && <a href={roadMap.link} draggable={false} target={roadMap.isNewTab ? '_blank' : '_self'} rel="noreferrer" />}
          <div
            className="bg-image"
            style={{
              backgroundImage: roadMap.imageUrl ? `url(${roadMap.imageUrl})` : undefined,
            }}
          />
          <div className="road-map">
            <div className="road-map-header">
              <p className="road-map-title">{roadMap.title}</p>
              <i className={`fa ${roadMap.isLocked ? 'fa-lock' : 'fa-unlock'}`} />
            </div>
            {roadMap.isLocked && <div className="lock-icon"><i className="fa fa-lock" /></div>}
            {/* <img className="bg-image" src={roadMap.imageUrl || IMAGES_URL.DEFAULT_ROAD_MAP} alt="" /> */}
            <div className="road-map-body">
              <div className="road-map-content">
                <div>
                  <p className="road-map-timeline">{roadMap.timeline}</p>
                  <h2 className="road-map-headline">{roadMap.headline}</h2>
                  <p className="road-map-summary">{roadMap.summary}</p>
                </div>
                {!roadMap.isLocked && roadMap.link && (
                  <div className="road-map-icons">
                    {roadMap.link.includes('twitter.com') && <img src={IMAGES_URL.TWITTER_LOGO} alt="" />}
                    {roadMap.isNewTab && <img src={IMAGES_URL.EXTERNAL_LINK} alt="" />}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        <ContentLoader viewBox="0 0 270 350" width={270} gradientRatio={1.2} backgroundColor="#d6d6d6">
          <rect x="0" y="0" rx="20" ry="20" width="270" height="350" />
        </ContentLoader>
      )}
    </div>
  );
}
