import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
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
  isLoggedInSelector, userWalletSelector,
} from 'src/store/userWallet/selector';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import { getChickenName } from 'src/utils/chicken';
import { getUserName } from 'src/utils/utils';
import { IMAGES_URL } from 'src/constant/images';
import { useThemeContext } from 'src/contexts/theme';
import { useTranslation } from 'react-i18next';

import { ChickenImg } from 'src/components/chickenImg';
import { sortCaret } from 'src/components/sortCaret';

export function AugustusAugurTournament() {
  const dispatch = useDispatch();
  const { theme } = useThemeContext();

  const tournament = useSelector(tournamentSelector);
  const isReached = useSelector(tournamentRankingsReachedSelector);
  const rankings = useSelector(tournamentRankingsSelector);
  const rankingsCount = useSelector(tournamentRankingsCountSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const isLoading = useSelector(tournamentRankingLoadingSelector);
  const userWallet = useSelector(userWalletSelector);

  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<any>();
  const [limit] = useState(10);
  const [unqualifiedChickens, setUnqualifiedChickens] = useState(false);
  const [myChickenOnly, setMyChickenOnly] = useState(false);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isLoading || isReached) return;

    getTournamentRankings(page + 1);
  }, isLoading);

  const getTournamentRankings = useCallback(
    (pageNumber: number) => {
      if (tournament?.url !== 'augustus-augur') {
        return;
      }

      setPage(pageNumber);
      const request = {
        url: tournament.url,
        sort,
        limit,
        page: pageNumber,
        unqualifiedChickens: unqualifiedChickens ? 1 : 0,
        userWalletId: myChickenOnly ? userWallet?.id : undefined,
      };

      dispatch(getTournamentRankingsRequest(request));
    },
    [
      dispatch,
      tournament,
      limit,
      sort,
      unqualifiedChickens,
      myChickenOnly,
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
    dispatch(getTournamentRequest('augustus-augur'));

    return () => {
      dispatch(clearTournament());
    };
  }, [dispatch]);

  useEffect(() => {
    getTournamentRankings(1);
  }, [getTournamentRankings]);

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
      dataField: 'peckingOrder',
      text: t('PO'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return (
          <span className="text-class">
            {row?.chicken?.peckingOrder}
          </span>
        );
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

        if (row.races >= tournament.maxRaces) {
          return (
            <div>
              {tournament.maxRaces}
              /
              {tournament.maxRaces}
              {' '}
              <img className="laurels-img" src={row.theme === 'dark' ? IMAGES_URL.LAUREL_LIGHT : IMAGES_URL.LAUREL_DARK} alt="laurels" />
            </div>
          );
        }

        return `${row.races}/${tournament.maxRaces}`;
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
              <h2 className="tournament-title">{tournament.name}</h2>
              {tournament.description && (
                <p
                  className="tournament-description"
                  // eslint-disable-next-line react/no-danger
                  dangerouslySetInnerHTML={{
                    __html: tournament.description,
                  }}
                />
              )}
              <img className="laurel-items-img" src={IMAGES_URL.LAUREL_ITEMS} alt="" />
              <div className="row table-buttons">
                <div className="col-md-12 pb-2 filters-btns filter-actions">
                  <div className="my-chickens-only">
                    <label className="switch">
                      <input
                        type="checkbox"
                        disabled={isLoading}
                        className="switch-input"
                        checked={unqualifiedChickens}
                        onChange={() => setUnqualifiedChickens(!unqualifiedChickens)}
                      />
                      <span className="switch-label" />
                      <span className="switch-handle" />
                    </label>
                    <span className="my-chicken">{t('UNQUALIFIED_CHICKENS_ONLY')}</span>
                  </div>
                  {isLoggedIn && (
                    <div className="my-chickens-only">
                      <label className="switch">
                        <input
                          type="checkbox"
                          disabled={isLoading}
                          className="switch-input"
                          checked={myChickenOnly}
                          onChange={() => setMyChickenOnly(!myChickenOnly)}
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
