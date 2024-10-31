import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import ReactTooltip from 'react-tooltip';
import { getChickenSeasonBadgesRequest } from 'src/store/chicken/reducer';
import {
  chickenSeasonBadgesReachedSelector,
  chickenSeasonBadgesSelector,
  chickenSelector,
  isFetchingChickenSeasonBadgesSelector,
} from 'src/store/chicken/selector';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';

import ContentLoader from 'react-content-loader';

export function SeasonBadges() {
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.CHICKEN_DETAILS.SEASON_BADGES' });

  const dispatch = useDispatch();
  const isFetching = useSelector(isFetchingChickenSeasonBadgesSelector);
  const badges = useSelector(chickenSeasonBadgesSelector);
  const isReached = useSelector(chickenSeasonBadgesReachedSelector);
  const chicken = useSelector(chickenSelector);

  const [page, setPage] = useState(1);
  const [limit] = useState(11);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isFetching) return;
    if (!isReached && chicken) {
      onFetchBadges(page + 1);
    }
  }, isFetching);

  const onFetchBadges = useCallback(
    (pageNumber: number) => {
      if (!chicken) {
        return;
      }

      setPage(pageNumber);
      dispatch(
        getChickenSeasonBadgesRequest({
          page: pageNumber,
          limit,
        }),
      );
    },
    [dispatch, limit, chicken],
  );

  useEffect(() => {
    onFetchBadges(1);
  }, [onFetchBadges]);

  return (
    <>
      <div className="table-responsive chicken-history chicken-trades mt-3">
        <div
          className="chicken-trades-collapse"
          data-target="#season-badges"
          aria-controls="season-badges"
          aria-expanded="true"
          aria-label="Toggle navigation"
          data-toggle="collapse"
        >
          <div
            className="chicken-trades-title"
          >
            {t('SEASONS')}
          </div>
        </div>
        <div id="season-badges" className="collapse show">
          <div className="chicken-badges-container">
            {badges.map((badge) => (
              <div className="chicken-badge">
                <img
                  src={badge.seasonBadge.image}
                  alt={badge.seasonBadge.toolTip}
                  data-for={`season-badge-${badge.id}`}
                  data-tip={badge.seasonBadge.toolTip}
                  data-iscapture="true"
                />
                <ReactTooltip id={`season-badge-${badge.id}`} />
              </div>
            ))}
            {!isFetching && badges.length === 0 && <p className="text-center">{t('NO_ACCOLADES')}</p> }
            {isFetching && (
              <>
                <div className="chicken-badge">
                  <ContentLoader viewBox="0 0 60 60" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="60" height="60" />
                  </ContentLoader>
                </div>
                <div className="chicken-badge">
                  <ContentLoader viewBox="0 0 60 60" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="60" height="60" />
                  </ContentLoader>
                </div>
                <div className="chicken-badge">
                  <ContentLoader viewBox="0 0 60 60" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="60" height="60" />
                  </ContentLoader>
                </div>
                <div className="chicken-badge">
                  <ContentLoader viewBox="0 0 60 60" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="60" height="60" />
                  </ContentLoader>
                </div>
                <div className="chicken-badge">
                  <ContentLoader viewBox="0 0 60 60" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="60" height="60" />
                  </ContentLoader>
                </div>
                <div className="chicken-badge">
                  <ContentLoader viewBox="0 0 60 60" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="60" height="60" />
                  </ContentLoader>
                </div>
                <div className="chicken-badge">
                  <ContentLoader viewBox="0 0 60 60" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="60" height="60" />
                  </ContentLoader>
                </div>
                <div className="chicken-badge">
                  <ContentLoader viewBox="0 0 60 60" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="60" height="60" />
                  </ContentLoader>
                </div>
                <div className="chicken-badge">
                  <ContentLoader viewBox="0 0 60 60" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="60" height="60" />
                  </ContentLoader>
                </div>
                <div className="chicken-badge">
                  <ContentLoader viewBox="0 0 60 60" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="60" height="60" />
                  </ContentLoader>
                </div>
                <div className="chicken-badge">
                  <ContentLoader viewBox="0 0 60 60" gradientRatio={1.2} backgroundColor="#d6d6d6">
                    <rect x="0" y="0" rx="5" ry="5" width="60" height="60" />
                  </ContentLoader>
                </div>
              </>
            )}
          </div>
          {badges.length > 0 && (<div ref={lastElementRef} />)}
        </div>
      </div>
    </>
  );
}
