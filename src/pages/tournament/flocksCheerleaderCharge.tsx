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
  getTournamentGroupRankingsRequest,
  getTournamentRequest,
} from 'src/store/tournament/reducer';
import {
  tournamentGroupRankingsLoadingSelector,
  tournamentGroupRankingsSelector,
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
import { useTranslation } from 'react-i18next';
import { useThemeContext } from 'src/contexts/theme';
import { getUserName } from 'src/utils/utils';
import moment from 'moment-timezone';
import { Link } from 'react-router-dom';
import { sortCaret } from 'src/components/sortCaret';

const url = 'flocks-cheerleader-charge';

export function FlocksCheerleaderCharge() {
  const dispatch = useDispatch();
  const { theme } = useThemeContext();
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.TOURNAMENT' });

  const tournament = useSelector(tournamentSelector);
  const userWallet = useSelector(userWalletSelector);
  const isReached = useSelector(tournamentRankingsReachedSelector);
  const groupRankings = useSelector(tournamentGroupRankingsSelector);
  const isLoadingGroupRankings = useSelector(tournamentGroupRankingsLoadingSelector);
  const rankings = useSelector(tournamentRankingsSelector);
  const rankingsCount = useSelector(tournamentRankingsCountSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const isLoadingRankings = useSelector(tournamentRankingLoadingSelector);

  const [group, setGroup] = useState<string>('Flocks');
  const [page, setPage] = useState(1);
  const [isShowRule, setIsShowRule] = useState(false);
  const [sort, setSort] = useState<any>({
    field: 'position',
    order: 'asc',
  });
  const [limit] = useState(10);
  const [onlyMyChickens, setOnlyMyChickens] = useState(false);
  const userGroupNames = useMemo(() => groupRankings.filter((item) => item.isUserGroup).map((item) => item.group), [groupRankings]);
  const userGroupNamesString = useMemo(() => userGroupNames.join(', '), [userGroupNames]);
  const isLoading = useMemo(() => isLoadingRankings || isLoadingGroupRankings, [isLoadingRankings, isLoadingGroupRankings]);
  const isFlocksGroup = useMemo(() => group === 'Flocks', [group]);
  const [lastElementRef] = useInfiniteScroll(() => {
    if (isLoadingRankings || isReached) return;

    getTournamentRankings(page + 1);
  }, isLoadingRankings);

  const getTournamentRankings = useCallback(
    (pageNumber: number) => {
      if (!tournament) {
        return;
      }

      if (isFlocksGroup) {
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
        group,
        userWalletId: onlyMyChickens ? userWallet?.id : undefined,
      };

      dispatch(getTournamentRankingsRequest(request));
    },
    [
      dispatch,
      tournament,
      group,
      limit,
      sort,
      onlyMyChickens,
      userWallet,
      isFlocksGroup,
    ],
  );

  const getTournamentGroupRankings = useCallback(() => {
    dispatch(getTournamentGroupRankingsRequest({
      url,
      userWalletId: (isLoggedIn && userWallet) ? userWallet?.id : undefined,
    }));
  }, [dispatch, userWallet, isLoggedIn]);

  const onRefresh = () => {
    if (isLoading) {
      return;
    }

    getTournamentGroupRankings();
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
    dispatch(getTournamentRequest(url));
    return () => {
      dispatch(clearTournament());
    };
  }, [dispatch]);

  useEffect(() => {
    getTournamentGroupRankings();
  }, [getTournamentGroupRankings, isFlocksGroup]);

  useEffect(() => {
    getTournamentRankings(1);
  }, [getTournamentRankings]);

  const flockColumns = [
    {
      dataField: 'position',
      text: t('POS'),
      formatter: (cellContent: any, row: any, index: number) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return index + 1;
      },
    },
    {
      dataField: 'group',
      text: t('FLOCK'),
      events: {
        onClick: (e, column, columnIndex, row, rowIndex) => {
          setGroup(row.group);
        },
      },
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return <div style={{ textDecoration: 'underline' }}>{cellContent}</div>;
      },
    },
    {
      dataField: 'players',
      text: t('PLAYERS'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return cellContent;
      },
    },
    {
      dataField: 'races',
      text: t('RACES'),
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
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return cellContent;
      },
    },
  ];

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
      dataField: 'secondPoints',
      sort: true,
      sortCaret,
      text: t('OVERALL'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return cellContent;
      },
    },
    {
      dataField: 'owner',
      text: t('NAME'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return <Link to={`/chicken-profile/${row.userWalletId}`}>{getUserName(row.userWalletId, row.userWallet?.username)}</Link>;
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
      dataField: 'points',
      sort: true,
      sortCaret,
      text: t('POINTS'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return cellContent;
      },
    },
  ];

  const rowClasses = (row, rowIndex) => (row.isUserGroup ? 'assigned' : '');

  const list = useMemo(() => {
    const data = (isFlocksGroup ? groupRankings : rankings).map((item) => ({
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
  }, [groupRankings, rankings, isLoading, isFlocksGroup, rankingsCount, theme]);

  const description = useMemo(() => (!tournament ? '' : ejs.render(tournament.description, {
    startAt: moment(tournament.startAt).format('DD MMM, YYYY, HH:mm'),
    endAt: moment(tournament.endAt).format('DD MMM, YYYY, HH:mm'),
    group: userGroupNamesString ? `You are in the ${userGroupNamesString}` : 'Only players who raced prior to the start of this tournament are eligible to compete.',
  })), [tournament, userGroupNamesString]);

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

                <li className={group === 'Flocks' ? 'active' : ''}>
                  <a onClick={() => !isLoading && setGroup('Flocks')}>
                    Flocks
                  </a>
                </li>
                <li className={group === 'Bawkers' ? 'active' : ''}>
                  <a onClick={() => !isLoading && setGroup('Bawkers')}>
                    Bawkers
                  </a>
                </li>
                <li className={group === 'Clickity Chicks' ? 'active' : ''}>
                  <a onClick={() => !isLoading && setGroup('Clickity Chicks')}>
                    Clickity Chicks
                  </a>
                </li>
                <li className={group === 'Eggomaniacs' ? 'active' : ''}>
                  <a onClick={() => !isLoading && setGroup('Eggomaniacs')}>
                    Eggomaniacs
                  </a>
                </li>
                <li className={group === 'Lucky Cluckers' ? 'active' : ''}>
                  <a onClick={() => !isLoading && setGroup('Lucky Cluckers')}>
                    Lucky Cluckers
                  </a>
                </li>
              </ul>
              <div className="row table-buttons">
                <div className="col-md-12 pb-2 filters-btns filter-actions">
                  {isLoggedIn && !isFlocksGroup && (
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
                      <span className="my-chicken">{t('MY_PROGRESS')}</span>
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
                  rowClasses={rowClasses}
                  columns={isFlocksGroup ? flockColumns : columns}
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
