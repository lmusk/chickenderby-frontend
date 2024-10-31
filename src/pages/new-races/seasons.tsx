import React, {
  useEffect, useState, useCallback, useMemo,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet';
import BootstrapTable from 'react-bootstrap-table-next';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';

import moment from 'moment-timezone';
import { useTranslation } from 'react-i18next';
import {
  seasonLoadingSelector, seasonsCountSelector, seasonsReachedSelector, seasonsSelector,
} from 'src/store/season/selector';
import { getSeasonsRequest } from 'src/store/season/reducer';
import * as _ from 'lodash';
import { sortCaret } from 'src/components/sortCaret';
import { useNavigate } from 'react-router-dom';

export function Seasons() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isFetching = useSelector(seasonLoadingSelector);
  const isReached = useSelector(seasonsReachedSelector);
  const seasons = useSelector(seasonsSelector);
  const total = useSelector(seasonsCountSelector);

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [sort, setSort] = useState<any>({ field: 'id', order: 'DESC' });

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isFetching || isReached) return;

    onFetchSeasons(page + 1);
  }, isFetching);

  const onFetchSeasons = useCallback(
    (pageNumber: number) => {
      setPage(pageNumber);

      dispatch(
        getSeasonsRequest({
          page: pageNumber,
          limit,
          sort,
        }),
      );
    },
    [dispatch, limit, sort],
  );

  const onRefresh = useCallback(() => {
    onFetchSeasons(1);
  }, [onFetchSeasons]);

  const handleTableChange = (type, { sortField, sortOrder, data }) => {
    if (type === 'sort') {
      setSort({
        field: sortField,
        order: sortOrder,
      });
    }
  };
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.RACES.SEASONS' });

  useEffect(() => {
    onFetchSeasons(1);
  }, [onFetchSeasons]);

  const columns = [
    {
      dataField: 'name',
      text: t('SEASON'),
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
      dataField: 'startsAt',
      text: t('STARTED'),
      sort: true,
      sortCaret,
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return moment(cellContent).format('MMM Do, HH:mm');
      },
    },
    {
      dataField: 'endsAt',
      text: t('ENDED'),
      sort: true,
      sortCaret,
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return moment(cellContent).format('MMM Do, HH:mm');
      },
    },
    {
      dataField: 'status',
      text: t('STATUS'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        if (cellContent === 'live') {
          return <span className="price-green">{_.upperFirst(cellContent)}</span>;
        }

        return _.upperFirst(cellContent);
      },
    },
  ];

  const rowEvents = {
    onClick: (e, row, rowIndex) => {
      const url = `/season/${row.id}`;
      if (e.ctrlKey || e.metaKey) {
        // Control button or command button (macOS) is pressed
        window.open(url, '_blank');
      } else {
        // Control button or command button (macOS) is not pressed
        navigate(url);
      }
    },
  };

  const seasonList = useMemo(() => {
    if (isFetching) {
      const loadings = [];
      const loadingCount = Math.min(!total ? 10 : total - seasons.length, 10);

      for (let i = 0; i < loadingCount; i += 1) {
        loadings.push({ id: `loading_${i}`, loading: true });
      }

      return [...seasons, ...loadings];
    }

    return seasons;
  }, [seasons, isFetching, total]);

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
          data={seasonList}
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
