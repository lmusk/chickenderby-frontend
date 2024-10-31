import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import BootstrapTable from 'react-bootstrap-table-next';
import { Helmet } from 'react-helmet';
import ejs from 'ejs';

import {
  clearTournament,
  getLastTournamentRequest,
  getTournamentRankingsRequest,
  getTournamentRankingTotalsRequest,
  getTournamentRequest,
} from 'src/store/tournament/reducer';
import {
  tournamentRankingLoadingSelector,
  tournamentRankingsCountSelector,
  tournamentRankingsReachedSelector,
  tournamentRankingsSelector,
  tournamentRankingTotalsSelector,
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
import moment from 'moment-timezone';
import { ChickenImg } from 'src/components/chickenImg';
import { sortCaret } from 'src/components/sortCaret';
import { useNavigate } from 'react-router-dom';

const url = 'reggaebow';

export function ReggaebowTournament() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { theme } = useThemeContext();
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.TOURNAMENT' });

  const tournament = useSelector(tournamentSelector);
  const userWallet = useSelector(userWalletSelector);
  const rankingTotals = useSelector(tournamentRankingTotalsSelector);
  const isReached = useSelector(tournamentRankingsReachedSelector);
  const rankings = useSelector(tournamentRankingsSelector);
  const rankingsCount = useSelector(tournamentRankingsCountSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const isLoading = useSelector(tournamentRankingLoadingSelector);

  const [peckingOrder, setPeckingOrder] = useState<string>('S');
  const [page, setPage] = useState(1);
  const [isShowRule, setIsShowRule] = useState(false);
  const [sort, setSort] = useState<any>({
    field: 'position',
    order: 'asc',
  });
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
        sort: {
          ...sort,
          field: sort?.field === 'position_1' ? 'position' : sort?.field,
        },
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

  const getTournamentRankingTotals = useCallback(() => {
    if (!isLoggedIn) {
      return;
    }

    dispatch(getTournamentRankingTotalsRequest(url));
  }, [dispatch, isLoggedIn]);

  const onRefresh = () => {
    if (isLoading) {
      return;
    }

    getTournamentRankings(1);
    getTournamentRankingTotals();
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
    dispatch(getTournamentRequest(url));
    return () => {
      dispatch(clearTournament());
    };
  }, [dispatch]);

  useEffect(() => {
    getTournamentRankingTotals();
  }, [getTournamentRankingTotals, peckingOrder]);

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
          <div
            className="chicken-name-image"
            onClick={() => navigate(`/chicken-profile/${row.chickenId}`)}
          >
            {row.chicken && <ChickenImg src={row.chicken.clothingImage || row.chicken.image} size={35} />}
            <div className="ml-2">
              {' '}
              {getChickenName(row.chicken)}
            </div>
          </div>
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
      dataField: 'HPS',
      text: 'HPS',
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return `${row.chicken.heritage} / ${row.chicken.perfection}% / ${row.chicken.stock}`;
      },
    },
    {
      dataField: 'races',
      sort: true,
      sortCaret,
      text: t('RACES'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return cellContent;
      },
    },
    {
      dataField: 'secondPoints',
      sort: true,
      sortCaret,
      text: t('TICKETS'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return cellContent;
      },
    },
    {
      dataField: 'points',
      text: t('POINTS'),
      sort: true,
      sortCaret,
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return cellContent;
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

  const description = useMemo(() => (!tournament ? '' : ejs.render(tournament.description, {
    startAt: moment(tournament.startAt).format('DD MMM, YYYY, HH:mm'),
    endAt: moment(tournament.endAt).format('DD MMM, YYYY, HH:mm'),
  })), [tournament]);

  const totalTickets = useMemo(() => (rankingTotals?.totalSecondPoints || 0), [rankingTotals]);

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
                className="tournament-title-collapse new"
                data-target="#description"
                aria-controls="description"
                aria-expanded="false"
                aria-label="Toggle navigation"
                data-toggle="collapse"
                onClick={() => setIsShowRule(!isShowRule)}
              >
                <h2
                  className="tournament-title"
                >
                  {tournament.name}

                </h2>
                <div className="tournament-rule-toggle">{`${isShowRule ? 'Hide' : 'Show'} tournament rules`}</div>
              </div>

              {description && (
                <div
                  className="tournament-description collapse"
                  id="description"
                >
                  <p
                    // eslint-disable-next-line react/no-danger
                    dangerouslySetInnerHTML={{
                      __html: description,
                    }}
                  />
                </div>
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
                      <div className="my-chicken ml-5">
                        My Tickets:
                        {' '}
                        {totalTickets}
                      </div>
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
