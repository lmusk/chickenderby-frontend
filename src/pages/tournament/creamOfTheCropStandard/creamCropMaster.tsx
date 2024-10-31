import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import BootstrapTable from 'react-bootstrap-table-next';
import { Helmet } from 'react-helmet';
import moment from 'moment-timezone';
import ejs from 'ejs';

import {
  clearTournament,
  getLastTournamentRequest,
  getTournamentRankingsMasterRequest,
  getTournamentRequest,
} from 'src/store/tournament/reducer';
import {
  tournamentMasterRankingsSelector,
  tournamentRankingLoadingSelector,
  tournamentSelector,
} from 'src/store/tournament/selector';
import { getChickenName } from 'src/utils/chicken';
import { useTranslation } from 'react-i18next';

import { ChickenImg } from 'src/components/chickenImg';

export function CreamMaster({ url }: { url: string }) {
  const dispatch = useDispatch();
  const [isShowRule, setIsShowRule] = useState(false);

  const tournament = useSelector(tournamentSelector);
  const rankings = useSelector(tournamentMasterRankingsSelector);
  const isLoading = useSelector(tournamentRankingLoadingSelector);

  const getTournamentRankings = useCallback(
    () => {
      if (tournament?.url !== url) {
        return;
      }

      dispatch(getTournamentRankingsMasterRequest(tournament.url));
    },
    [dispatch, tournament.url, url],
  );

  const onRefresh = () => {
    if (isLoading) {
      return;
    }

    getTournamentRankings();
    dispatch(getLastTournamentRequest(null));
  };
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.TOURNAMENT' });

  useEffect(() => {
    dispatch(getTournamentRequest(url));

    return () => {
      dispatch(clearTournament());
    };
  }, [dispatch, url]);

  useEffect(() => {
    getTournamentRankings();
  }, [getTournamentRankings]);

  const renderColumn = (row: any, item: any) => {
    if (row.loading) {
      return <div className="loading-column" />;
    }

    if (!item) {
      return <></>;
    }

    return (
      <Link
        to={`./${item.group}`}
      >
        {item.chicken && (
          <>
            {item.chicken && <ChickenImg src={item.chicken.clothingImage || item.chicken.image} size={160} />}
            <p className="mt-2 mb-0">{getChickenName(item.chicken)}</p>
          </>
        )}
        <p className="mb-0">{item.userWallet?.username}</p>
        <p className="mb-0">
          {item.points}
          {' '}
          pts
          {' '}
          /
          {' '}
          {item.races}
          {' '}
          races
        </p>
      </Link>
    );
  };

  const columns = [
    {
      dataField: 'perfection',
      text: '',
      formatter: (cellContent: any, row: any) => cellContent,
    },
    {
      dataField: 'serama',
      text: 'Serama',
      formatter: (item: any, row: any) => renderColumn(row, item),
    },
    {
      dataField: 'sultan',
      text: 'Sultan',
      formatter: (item: any, row: any) => renderColumn(row, item),
    },
    {
      dataField: 'lakenvelder',
      text: 'Lakenvelder',
      formatter: (item: any, row: any) => renderColumn(row, item),
    },
    {
      dataField: 'dorking',
      text: 'Dorking',
      formatter: (item: any, row: any) => renderColumn(row, item),
    },
  ];

  const list = useMemo(() => {
    const result = [];

    for (let i = 100; i >= 90; i -= 1) {
      result.push({
        id: i,
        perfection: i,
        serama: rankings.find((item) => item.group === `Serama-${i}`),
        sultan: rankings.find((item) => item.group === `Sultan-${i}`),
        lakenvelder: rankings.find((item) => item.group === `Lakenvelder-${i}`),
        dorking: rankings.find((item) => item.group === `Dorking-${i}`),
        loading: isLoading,
      });
    }

    return result;
  }, [rankings, isLoading]);

  const description = useMemo(() => (!tournament ? '' : ejs.render(tournament.description, {
    startAt: moment(tournament.startAt).format('DD MMM, YYYY, HH:mm'),
    endAt: moment(tournament.endAt).format('DD MMM, YYYY, HH:mm'),
  })), [tournament]);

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
              <div className="row table-buttons">
                <div className="col-md-12 pb-2 filters-btns filter-actions">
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
                  data={list}
                  bordered={false}
                  columns={columns}
                  defaultSortDirection="asc"
                  noDataIndication={() => (isLoading ? '' : t('NO_RESULT'))}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
