import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import BootstrapTable from 'react-bootstrap-table-next';
import moment from 'moment-timezone';

import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import {
  chickenSelector, chickenTradeActivitiesCountSelector, chickenTradeActivitiesReachedSelector, chickenTradeActivitiesSelector, isFetchingChickenTradeActivitiesSelector,
} from 'src/store/chicken/selector';

import { IMAGES_URL } from 'src/constant/images';
import { useTranslation } from 'react-i18next';
import { getChickenTradeActivitiesRequest } from 'src/store/chicken/reducer';
import { isCheckingMarketplaceAssignmentSelector } from 'src/store/marketplace/selector';
import { Link } from 'react-router-dom';
import { getUserName } from 'src/utils/utils';
import { sortCaret } from 'src/components/sortCaret';

export function TradeActivities() {
  const dispatch = useDispatch();
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.CHICKEN_DETAILS.TRADE_ACTIVITIES' });
  const isFetching = useSelector(isFetchingChickenTradeActivitiesSelector);
  const activities = useSelector(chickenTradeActivitiesSelector);
  const total = useSelector(chickenTradeActivitiesCountSelector);
  const isReached = useSelector(chickenTradeActivitiesReachedSelector);
  const chicken = useSelector(chickenSelector);
  const isChecking = useSelector(isCheckingMarketplaceAssignmentSelector);
  const [sort, setSort] = useState<any>({ field: 'timestamp', order: 'DESC' });

  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isFetching) return;
    if (!isReached && chicken) {
      onFetchActivities(page + 1);
    }
  }, isFetching);

  const onFetchActivities = useCallback(
    (pageNumber: number) => {
      if (!chicken) {
        return;
      }

      setPage(pageNumber);
      dispatch(
        getChickenTradeActivitiesRequest({
          page: pageNumber,
          limit,
          filter: JSON.stringify({
            chickenId: chicken.id,
          }),
          sort,
        }),
      );
    },
    [dispatch, limit, chicken, sort],
  );

  const handleTableChange = (type, { sortField, sortOrder, data }) => {
    if (type === 'sort') {
      setSort({
        field: sortField,
        order: sortOrder,
      });
    }
  };

  useEffect(() => {
    if (!isChecking) {
      onFetchActivities(1);
    }
  }, [isChecking, dispatch, onFetchActivities]);

  const columns = [
    {
      sort: true,
      sortCaret,
      dataField: 'price',
      text: t('PRICE'),
      formatter: (data: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return (
          <div className="flex items-center">
            <img src={IMAGES_URL.WETH} alt="" className="weth-icon" />
            <div className="ml-2 mr-2">{row.price}</div>
          </div>
        );
      },
    },
    {
      dataField: 'seller',
      text: t('FROM'),
      formatter: (data: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return <Link to={`/chicken-profile/${row.seller}`}>{getUserName(row.seller, row.sellerUserWallet?.username)}</Link>;
      },
    },
    {
      dataField: 'buyer',
      text: t('TO'),
      formatter: (data: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return <Link to={`/chicken-profile/${row.buyer}`}>{getUserName(row.buyer, row.buyerUserWallet?.username)}</Link>;
      },
    },
    {
      sort: true,
      sortCaret,
      dataField: 'timestamp',
      text: t('DATE'),
      formatter: (data: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return (
          <>
            {moment(data).format('Do MMM YYYY')}
            <span className="block" />
            {' '}
            {moment(data).format('HH:mm')}
          </>
        );
      },
    },
  ];

  const activityList = useMemo(() => {
    if (isFetching) {
      const loadings = [];
      const loadingCount = Math.min(!total ? limit : total - activities.length, limit);

      for (let i = 0; i < loadingCount; i += 1) {
        loadings.push({ id: `loading_${i}`, loading: true });
      }

      return [...activities, ...loadings];
    }

    return activities;
  }, [activities, isFetching, total, limit]);

  return (
    <>
      <div className="table-responsive chicken-history chicken-trades mt-3">
        <div
          className="chicken-trades-collapse"
          data-target="#trades-activities"
          aria-controls="trades-activities"
          aria-expanded="true"
          aria-label="Toggle navigation"
          data-toggle="collapse"
        >
          <div
            className="chicken-trades-title"
          >
            {t('ACTIVITY')}
          </div>
        </div>
        <div id="trades-activities" className="collapse show">
          <BootstrapTable
            striped
            hover
            keyField="id"
            remote={{ sort: true }}
            onTableChange={handleTableChange}
            data={activityList}
            bordered={false}
            columns={columns}
            defaultSortDirection="asc"
            noDataIndication={() => (isFetching ? '' : t('NO_TRADE_ACTIVITIES'))}
          />
        </div>
      </div>
      {activities.length > 0 && (<div ref={lastElementRef} />)}
    </>
  );
}
