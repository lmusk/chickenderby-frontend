import React, {
  useEffect, useState, useCallback, useMemo,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet';
import BootstrapTable from 'react-bootstrap-table-next';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';

import { getTournamentsRequest } from 'src/store/tournament/reducer';

import {
  tournamentsCountSelector, tournamentsLoadingSelector, tournamentsReachedSelector, tournamentsSelector,
} from 'src/store/tournament/selector';
import moment from 'moment-timezone';
import { useTranslation } from 'react-i18next';
import { sortCaret } from 'src/components/sortCaret';
import { useNavigate } from 'react-router-dom';

export function Tournaments() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isFetching = useSelector(tournamentsLoadingSelector);
  const isReached = useSelector(tournamentsReachedSelector);
  const tournaments = useSelector(tournamentsSelector);
  const total = useSelector(tournamentsCountSelector);

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [sort, setSort] = useState<any>({ field: 'id', order: 'DESC' });

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isFetching || isReached) return;

    onFetchTournaments(page + 1);
  }, isFetching);

  const onFetchTournaments = useCallback(
    (pageNumber: number) => {
      setPage(pageNumber);

      dispatch(
        getTournamentsRequest({
          page: pageNumber,
          limit,
          sort,
        }),
      );
    },
    [dispatch, limit, sort],
  );

  const onRefresh = useCallback(() => {
    onFetchTournaments(1);
  }, [onFetchTournaments]);

  const handleTableChange = (type, { sortField, sortOrder, data }) => {
    if (type === 'sort') {
      setSort({
        field: sortField,
        order: sortOrder,
      });
    }
  };
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.RACES.TOURNAMENTS' });

  useEffect(() => {
    onFetchTournaments(1);
  }, [onFetchTournaments]);

  const columns = [
    {
      dataField: 'name',
      text: t('TOURNAMENT'),
      classes: 'name-column',
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return cellContent;
      },
    },
    {
      dataField: 'status',
      text: t('STATUS'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        const startAt = moment(row.startAt);
        const endAt = moment(row.endAt);
        const now = moment();

        if (now.isBetween(startAt, endAt, undefined, '[]')) {
          return <span className="price-green">{t('LIVE')}</span>;
        }

        if (now.isBefore(startAt)) {
          return t('PENDING');
        }

        return t('COMPLETED');
      },
    },
    {
      dataField: 'startAt',
      text: t('STARTED'),
      sort: true,
      sortCaret,
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return moment.utc(cellContent).format('MMM Do, HH:mm UTC');
      },
    },
    {
      dataField: 'endAt',
      text: t('ENDED'),
      sort: true,
      sortCaret,
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return moment.utc(cellContent).format('MMM Do, HH:mm UTC');
      },
    },
  ];

  const rowEvents = {
    onClick: (e, row, rowIndex) => {
      const url = `/tournament/${row.url}`;
      if (e.ctrlKey || e.metaKey) {
        // Control button or command button (macOS) is pressed
        window.open(url, '_blank');
      } else {
        // Control button or command button (macOS) is not pressed
        navigate(url);
      }
    },
  };

  const tournamentList = useMemo(() => {
    if (isFetching) {
      const loadings = [];
      const loadingCount = Math.min(!total ? 10 : total - tournaments.length, 10);

      for (let i = 0; i < loadingCount; i += 1) {
        loadings.push({ id: `loading_${i}`, loading: true });
      }

      return [...tournaments, ...loadings];
    }

    return tournaments;
  }, [tournaments, isFetching, total]);

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{t('TITLE')}</title>
      </Helmet>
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
          remote={{ sort: true }}
          onTableChange={handleTableChange}
          data={tournamentList}
          bordered={false}
          columns={columns}
          defaultSortDirection="asc"
          rowEvents={rowEvents}
          noDataIndication={() => (isFetching ? '' : t('NO_RESULT'))}
        />
      </div>
      <div ref={lastElementRef} />
    </>
  );
}
