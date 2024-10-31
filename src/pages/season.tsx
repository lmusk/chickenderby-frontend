import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import BootstrapTable from 'react-bootstrap-table-next';
import { Helmet } from 'react-helmet';
import * as moment from 'moment-timezone';
import {
  isLoggedInSelector,
  userWalletSelector,
} from 'src/store/userWallet/selector';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import { getChickenName } from 'src/utils/chicken';
import { useTranslation } from 'react-i18next';
import { getUserName } from 'src/utils/utils';
import {
  seasonSelector, seasonRankingsReachedSelector, seasonRankingsSelector, seasonRankingsCountSelector, seasonRankingsLoadingSelector,
} from 'src/store/season/selector';
import { clearSeason, getSeasonRankingsRequest, getSeasonRequest } from 'src/store/season/reducer';
import Countdown from 'react-countdown';
import { IS_PRODUCTION_ENV } from 'src/utils/config';
import { ChickenImg } from 'src/components/chickenImg';
import { sortCaret } from 'src/components/sortCaret';

type SeasonParams = {
  id: string;
};

export function Season() {
  const dispatch = useDispatch();
  const { id } = useParams<SeasonParams>();

  const season = useSelector(seasonSelector);
  const userWallet = useSelector(userWalletSelector);
  const isReached = useSelector(seasonRankingsReachedSelector);
  const rankings = useSelector(seasonRankingsSelector);
  const rankingsCount = useSelector(seasonRankingsCountSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const isLoading = useSelector(seasonRankingsLoadingSelector);

  const isLive = useMemo(() => season?.status === 'live', [season]);
  const isPending = useMemo(() => season?.status === 'pending', [season]);
  const isCompleted = useMemo(() => season?.status === 'completed', [season]);

  const [peckingOrder, setPeckingOrder] = useState<string>('S');
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<any>();
  const [limit] = useState(10);
  const [onlyMyChickens, setOnlyMyChickens] = useState(false);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isLoading || isReached) return;

    getSeasonRankings(page + 1);
  }, isLoading);

  const getSeasonRankings = useCallback(
    (pageNumber: number) => {
      if (!season?.id) {
        return;
      }

      setPage(pageNumber);
      const request = {
        id: season.id,
        sort,
        limit,
        page: pageNumber,
        peckingOrder,
        userWalletId: onlyMyChickens ? userWallet?.id : undefined,
      };

      dispatch(getSeasonRankingsRequest(request));
    },
    [
      dispatch,
      season,
      peckingOrder,
      limit,
      sort,
      onlyMyChickens,
      userWallet,
    ],
  );

  const onRefresh = () => {
    if (isLoading) {
      return;
    }

    getSeasonRankings(1);
  };

  const handleTableChange = (type, { sortField, sortOrder, data }) => {
    if (type === 'sort') {
      setSort({
        field: sortField,
        order: sortOrder,
      });
    }
  };
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.SEASON' });

  useEffect(() => {
    if (id) {
      dispatch(getSeasonRequest(id));
    }

    return () => {
      dispatch(clearSeason());
    };
  }, [dispatch, id]);

  useEffect(() => {
    getSeasonRankings(1);
  }, [getSeasonRankings]);

  const rendererLive = ({
    days, hours, minutes, seconds, completed,
  }) => {
    if (completed) {
      return <span>{t('COMPLETED')}</span>;
    }
    // Render a countdown
    return (
      <span>
        {t('ENDS_IN')}
        {' '}
        {days > 0 && (
          <>
            {days}
            d
            {' '}
          </>
        )}
        {String(hours).padStart(2, '0')}
        h
        {' '}
        {String(minutes).padStart(2, '0')}
        m
      </span>
    );
  };

  const rendererPending = ({
    days, hours, minutes, seconds, completed,
  }) => {
    if (completed) {
      return <span>{t('LIVE')}</span>;
    }
    // Render a countdown
    return (
      <span>
        {t('STARTS_IN')}
        {' '}
        {days > 0 && (
          <>
            {days}
            d
            {' '}
          </>
        )}
        {String(hours).padStart(2, '0')}
        h
        {' '}
        {String(minutes).padStart(2, '0')}
        m
      </span>
    );
  };

  const columns = [
    {
      dataField: 'position',
      sort: true,
      sortCaret,
      text: t('POS'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return cellContent;
      },
    },
    {
      dataField: 'name',
      text: t('NAME'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return (
          <Link
            className="chicken-name-image"
            to={`/chicken-profile/${row.chickenId}`}
          >
            {row.chicken && <ChickenImg src={row.chicken.clothingImage || row.chicken.image} size={35} />}
            <div className="ml-2">
              {' '}
              {getChickenName(row.chicken)}
            </div>
          </Link>
        );
      },
    },
    {
      dataField: 'owner',
      text: t('OWNER'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return getUserName(row.chicken?.userWalletId, row.chicken?.username);
      },
    },
    {
      dataField: 'heritage',
      text: t('HERITAGE'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return row.chicken?.heritage || '';
      },
    },
    {
      dataField: 'perfection',
      text: t('PERFECTION'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return `${row.chicken?.perfection || ''} %`;
      },
    },
    {
      sort: true,
      sortCaret,
      dataField: 'races',
      text: t('RACES'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return cellContent;
      },
    },
  ];

  const list = useMemo(() => {
    const data = rankings;

    if (isLoading) {
      const loadingCount = Math.min(
        !rankingsCount ? 10 : rankingsCount - rankings.length,
        10,
      );
      const loadings = [];

      for (let i = 0; i < loadingCount; i += 1) {
        loadings.push({ id: `loading_${i}`, loading: true });
      }

      return [...data, ...loadings];
    }

    return data;
  }, [rankings, isLoading, rankingsCount]);

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{t('TITLE')}</title>
      </Helmet>
      <div className="table-section tournament">
        <div className="container">
          {season && (
            <div className="table-box">
              <div
                className="tournament-title-collapse"
                data-target="#description"
                aria-controls="description"
                aria-expanded="false"
                aria-label="Toggle navigation"
                data-toggle="collapse"
              >
                <h2
                  className="tournament-title"
                >
                  {IS_PRODUCTION_ENV ? season.name : `${season.name} ${t('SEASON_RANKINGS')}`}
                  {' - '}
                  {isCompleted && t('ENDED_ON')}
                  {isLive && (
                    <Countdown
                      date={moment.utc(season.endsAt).toDate()}
                      renderer={rendererLive}
                    />
                  )}
                  {isPending && (
                    <Countdown
                      date={moment.utc(season.startsAt).toDate()}
                      renderer={rendererPending}
                    />
                  )}
                  {isCompleted && (
                    <>
                      {' '}
                      {moment.utc(season.endsAt).format('YYYY-MM-DD')}
                    </>
                  )}

                </h2>
              </div>

              {season.description && (
                <p
                  className="tournament-description collapse"
                  id="description"
                  // eslint-disable-next-line react/no-danger
                  dangerouslySetInnerHTML={{
                    __html: season.description,
                  }}
                />
              )}
              <ul>
                <li className={peckingOrder === 'S' ? 'active' : ''}>
                  <a onClick={() => !isLoading && setPeckingOrder('S')}>
                    S
                  </a>
                </li>
                <li className={peckingOrder === 'A' ? 'active' : ''}>
                  <a onClick={() => !isLoading && setPeckingOrder('A')}>
                    A
                  </a>
                </li>
                <li className={peckingOrder === 'B' ? 'active' : ''}>
                  <a onClick={() => !isLoading && setPeckingOrder('B')}>
                    B
                  </a>
                </li>
                <li className={peckingOrder === 'C' ? 'active' : ''}>
                  <a onClick={() => !isLoading && setPeckingOrder('C')}>
                    C
                  </a>
                </li>
                <li className={peckingOrder === 'D' ? 'active' : ''}>
                  <a onClick={() => !isLoading && setPeckingOrder('D')}>
                    D
                  </a>
                </li>
                <li className={peckingOrder === 'E' ? 'active' : ''}>
                  <a onClick={() => !isLoading && setPeckingOrder('E')}>
                    E
                  </a>
                </li>
              </ul>
              <div className="row table-buttons">
                <div className="col-md-12 pb-2 filters-btns filter-actions">
                  {isLoggedIn && (
                    <div className="my-chickens-only">
                      <label className="switch">
                        <input
                          type="checkbox"
                          disabled={isLoading}
                          className="switch-input"
                          checked={onlyMyChickens}
                          onChange={() => setOnlyMyChickens(!onlyMyChickens)}
                        />
                        <span className="switch-label" />
                        <span className="switch-handle" />
                      </label>
                      <span className="my-chicken">{t('MY_CHICKENS_ONLY')}</span>
                    </div>
                  )}
                  <div className="flex">
                    <button
                      className="btn btn-refresh mr-2"
                      type="button"
                      onClick={onRefresh}
                    >
                      {t('REFRESH')}
                    </button>
                  </div>
                </div>
              </div>
              <div className="table-responsive">
                <BootstrapTable
                  striped
                  hover
                  keyField="id"
                  remote={{ sort: true }}
                  onTableChange={handleTableChange}
                  data={list}
                  bordered={false}
                  columns={columns}
                  defaultSortDirection="asc"
                  noDataIndication={() => (isLoading ? '' : t('NO_RESULT'))}
                />
              </div>
              <div ref={lastElementRef} />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
