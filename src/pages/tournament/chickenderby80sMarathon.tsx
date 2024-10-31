import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import ejs from 'ejs';
import moment from 'moment-timezone';

import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import BootstrapTable from 'react-bootstrap-table-next';
import { Helmet } from 'react-helmet';

import {
  clearTournament,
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
import { getUserName } from 'src/utils/utils';
import { ChickenImg } from 'src/components/chickenImg';
import { ProgressBar } from 'src/components/progressBar';
import { sortCaret } from 'src/components/sortCaret';

const url = 'chickenderby-80s-marathon';

export function ChickenDerby80sMarathonTournament() {
  const dispatch = useDispatch();

  const tournament = useSelector(tournamentSelector);
  const userWallet = useSelector(userWalletSelector);
  const isReached = useSelector(tournamentRankingsReachedSelector);
  const rankings = useSelector(tournamentRankingsSelector);
  const rankingsCount = useSelector(tournamentRankingsCountSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const isLoading = useSelector(tournamentRankingLoadingSelector);

  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<any>();
  const [isShowRule, setIsShowRule] = useState(false);
  const [limit] = useState(10);
  const [onlyMyChickens, setOnlyMyChickens] = useState(false);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isLoading || isReached) return;

    getTournamentRankings(page + 1);
  }, isLoading);

  const getTournamentRankings = useCallback(
    (pageNumber: number) => {
      if (tournament?.url !== url) {
        return;
      }

      setPage(pageNumber);
      const request = {
        url: tournament.url,
        sort,
        limit,
        page: pageNumber,
        userWalletId: onlyMyChickens ? userWallet?.id : undefined,
      };

      dispatch(getTournamentRankingsRequest(request));
    },
    [
      dispatch,
      tournament,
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
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.TOURNAMENT' });

  useEffect(() => {
    dispatch(getTournamentRequest(url));

    return () => {
      dispatch(clearTournament());
    };
  }, [dispatch]);

  useEffect(() => {
    getTournamentRankings(1);
  }, [getTournamentRankings]);

  const description = useMemo(() => (!tournament ? '' : ejs.render(tournament.description, {
    startAt: moment(tournament.startAt).format('DD MMM, YYYY, HH:mm'),
    endAt: moment(tournament.endAt).format('DD MMM, YYYY, HH:mm'),
  })), [tournament]);

  const columns = [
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
      dataField: 'races',
      text: t('RACES'),
      sort: true,
      sortCaret,
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return cellContent;
      },
    },
    {
      dataField: 'points',
      text: t('TOTAL_DISTANCE'),
      sort: true,
      sortCaret,
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return cellContent;
      },
    },
    {
      dataField: 'progress',
      text: t('PROGRESS'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return (
          <ProgressBar
            width={200}
            value={row.points}
            maxValue={42195}
            steps={[{
              value: 10549,
              color: 'green',
            }, {
              value: 21098,
              color: 'red',
            }, {
              value: 31647,
              color: 'purple',
            }, {
              value: 42195,
              color: 'yellow',
            }]}
          />
        );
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
                <p
                  className="tournament-description collapse"
                  id="description"
                  // eslint-disable-next-line react/no-danger
                  dangerouslySetInnerHTML={{
                    __html: description,
                  }}
                />
              )}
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
