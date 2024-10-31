import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import BootstrapTable from 'react-bootstrap-table-next';
import { Helmet } from 'react-helmet';

import {
  getLastTournamentRequest,
  getTournamentRankingsRequest,
  getTournamentRequest,
} from 'src/store/tournament/reducer';
import {
  tournamentRankingLoadingSelector,
  tournamentRankingsCountSelector,
  tournamentRankingsReachedSelector,
  tournamentRankingsSelector,
  tournamentSelector,
} from 'src/store/tournament/selector';
import {
  isLoggedInSelector,
  userWalletSelector,
} from 'src/store/userWallet/selector';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import { getChickenName } from 'src/utils/chicken';
import { useTranslation } from 'react-i18next';
import { useThemeContext } from 'src/contexts/theme';
import { getUserName } from 'src/utils/utils';

import { ChickenImg } from 'src/components/chickenImg';
import { sortCaret } from 'src/components/sortCaret';

export function CutTheMustardTournament() {
  const dispatch = useDispatch();
  const { theme } = useThemeContext();
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.TOURNAMENT' });

  const tournament = useSelector(tournamentSelector);
  const userWallet = useSelector(userWalletSelector);
  const isReached = useSelector(tournamentRankingsReachedSelector);
  const rankings = useSelector(tournamentRankingsSelector);
  const rankingsCount = useSelector(tournamentRankingsCountSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const isLoading = useSelector(tournamentRankingLoadingSelector);

  const [peckingOrder, setPeckingOrder] = useState<string>('All');
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<any>();
  const [limit] = useState(10);
  const [onlyMyChickens, setOnlyMyChickens] = useState(false);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isLoading || isReached) return;

    getTournamentRankings(page + 1);
  }, isLoading);

  const getTournamentRankings = useCallback(
    (pageNumber: number) => {
      if (!tournament) {
        return;
      }

      setPage(pageNumber);
      const request = {
        url: tournament.url,
        sort,
        limit,
        page: pageNumber,
        group: peckingOrder,
        userWalletId: onlyMyChickens ? userWallet?.id : undefined,
      };

      dispatch(getTournamentRankingsRequest(request));
    },
    [
      dispatch,
      tournament,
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

    getTournamentRankings(1);
    dispatch(getLastTournamentRequest(null));
  };

  const handleTableChange = (type, { sortField, sortOrder, data }) => {
    if (type === 'sort') {
      setSort({
        field: sortField,
        order: sortOrder,
      });
    }
  };

  useEffect(() => {
    dispatch(getTournamentRequest('cut-the-mustard'));
  }, [dispatch]);

  useEffect(() => {
    getTournamentRankings(1);
  }, [getTournamentRankings]);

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

        return getUserName(row.userWalletId, row.userWallet?.username);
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
    peckingOrder === 'All' && (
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
      }
    ),
    {
      dataField: 'points',
      sort: true,
      sortCaret,
      text: peckingOrder === 'All' ? t('POINTS') : t('TICKETS'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        if (peckingOrder === 'All') {
          return (
            <div>
              {`${cellContent} / 40`}
              {cellContent >= 40 && (
                <img style={{ height: 20, marginLeft: 10 }} src={row.theme === 'dark' ? 'https://d27f7k2pulu3i4.cloudfront.net/prizes/bugle_icon_white.png' : 'https://d27f7k2pulu3i4.cloudfront.net/prizes/bugle_icon.png'} alt="" />
              )}
            </div>
          );
        }

        return cellContent;
      },
    },
    peckingOrder !== 'All' && {
      dataField: 'totalGroupPoints',
      text: t('TICKET_PERCENTAGE'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return `${((row.points / row.totalGroupPoints) * 100).toFixed(2)} %`;
      },
    },
  ];

  const list = useMemo(() => {
    const data = rankings.map((item) => ({
      ...item,
      theme,
    }));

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
  }, [rankings, isLoading, rankingsCount, theme]);

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{t('TITLE')}</title>
      </Helmet>
      <div className="table-section tournament">
        <div className="container">
          {tournament && (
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
                  {tournament.name}

                </h2>
              </div>

              {tournament.description && (
                <p
                  className="tournament-description collapse"
                  id="description"
                  // eslint-disable-next-line react/no-danger
                  dangerouslySetInnerHTML={{
                    __html: tournament.description,
                  }}
                />
              )}
              <ul>
                <li className={peckingOrder === 'All' ? 'active' : ''}>
                  <a onClick={() => !isLoading && setPeckingOrder('All')}>
                    <img style={{ width: 37 }} src={theme === 'dark' ? 'https://d27f7k2pulu3i4.cloudfront.net/prizes/bugle_icon_white.png' : 'https://d27f7k2pulu3i4.cloudfront.net/prizes/bugle_icon.png'} alt="" />
                  </a>
                </li>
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
