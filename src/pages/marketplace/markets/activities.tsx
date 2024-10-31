import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import { Helmet } from 'react-helmet';
import BootstrapTable from 'react-bootstrap-table-next';

import 'src/assets/css/tradeActivity.css';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  getChickenTradeActivitiesRequest,
  // getMarketplaceStatusRequest,
} from 'src/store/marketplace/reducer';
// import { CHICKEN_CONTRACT_ADDRESS } from 'src/utils/config';
import {
  chickenTradeActivitiesCountSelector,
  chickenTradeActivitiesReachedSelector,
  chickenTradeActivitiesSelector,
  isFetchingMarketplaceListSelector,
  // marketPlaceStatusSelector,
} from 'src/store/marketplace/selector';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import { Link } from 'react-router-dom';
import { ChickenImg } from 'src/components/chickenImg';
import { sortCaret } from 'src/components/sortCaret';
import { getChickenName } from 'src/utils/chicken';
import { IMAGES_URL } from 'src/constant/images';
import moment from 'moment-timezone';
import {
  // formatNumber,
  // normalizeNumber,
  getUserName,
} from 'src/utils/utils';

export function TradeActivities() {
  const dispatch = useDispatch();
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.MARKETPLACE' });
  const isReached = useSelector(chickenTradeActivitiesReachedSelector);
  const activities = useSelector(chickenTradeActivitiesSelector);
  const total = useSelector(chickenTradeActivitiesCountSelector);
  const isFetching = useSelector(isFetchingMarketplaceListSelector);
  // const marketplaceStatus = useSelector(marketPlaceStatusSelector);
  const [sort, setSort] = useState<any>({ field: 'timestamp', order: 'DESC' });

  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isFetching || isReached) return;

    onFetchTradeActivities(page + 1);
  }, isFetching);

  const onFetchTradeActivities = useCallback(
    (pageNumber: number) => {
      setPage(pageNumber);

      dispatch(
        getChickenTradeActivitiesRequest({
          page: pageNumber,
          limit,
          sort,
        }),
      );
    },
    [dispatch, limit, sort],
  );

  useEffect(() => {
    onFetchTradeActivities(1);
  }, [onFetchTradeActivities]);

  // useEffect(() => {
  //   dispatch(getMarketplaceStatusRequest(CHICKEN_CONTRACT_ADDRESS));
  // }, [dispatch]);

  const activityList = useMemo(() => {
    if (isFetching) {
      const loadings = [];
      const loadingCount = Math.min(!total ? 10 : total - activities.length, 10);

      for (let i = 0; i < loadingCount; i += 1) {
        loadings.push({ id: `loading_${i}`, loading: true });
      }

      return [...activities, ...loadings];
    }

    return activities;
  }, [activities, isFetching, total]);

  const handleTableChange = (type, { sortField, sortOrder, data }) => {
    if (type === 'sort') {
      setSort({
        field: sortField,
        order: sortOrder,
      });
    }
  };

  const columns = [
    {
      dataField: 'chicken',
      text: t('SOLD'),
      formatter: (chicken: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return (
          <div className="flex items-center justify-center">
            <Link to={`/chicken-profile/${chicken.id}/trades`}>
              <ChickenImg margin={5} src={chicken.image} size={40} />
            </Link>
          </div>
        );
      },
    },
    {
      dataField: 'tokenId',
      text: t('NAME'),
      formatter: (tokenId: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return (
          <Link to={`/chicken-profile/${tokenId}/trades`}>
            {getChickenName(row.chicken)}
          </Link>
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
      dataField: 'price',
      text: t('PRICE'),
      formatter: (data: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return (
          <div className="flex items-center justify-center">
            <img src={IMAGES_URL.WETH} alt="" className="weth-icon" />
            <div className="ml-2 mr-2">{row.price}</div>
          </div>
        );
      },
    },
    // {
    //   dataField: 'tokensAttached',
    //   text: t('TRADED'),
    //   formatter: (data: any, row: any) => {
    //     if (row.loading) {
    //       return <div className="loading-column" />;
    //     }

    //     return (
    //       <div className="flex items-center justify-center">
    //         {row.tokenTradeActivities?.map((item) => (
    //           <Link to={`/chicken-profile/${item.chicken.id}/summary`} key={item.chicken.id}>
    //             <ChickenImg margin={5} src={item.chicken.image} size={40} />
    //           </Link>
    //         ))}
    //       </div>
    //     );
    //   },
    // },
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

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{t('TRADE_ACTIVITY_TITLE')}</title>
      </Helmet>
      <div className="trade-section">
        <div className="container">
          <div className="table-box table-box-trade center">
            {/* <div className="total-trade mt-4">
              <div>
                <h5>{t('TOTAL_TRADES')}</h5>
                <h2>{formatNumber(marketplaceStatus?.totalTrades || 0, '0,0')}</h2>
              </div>
              <div className="border-left" />
              <div>
                <h5>{t('WETH_TRADED')}</h5>
                <h2>{normalizeNumber(marketplaceStatus?.totalVolume || 0)}</h2>
              </div>
            </div> */}
            <div className="table-responsive">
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
                noDataIndication={() => (isFetching ? '' : t('NO_RESULT'))}
              />
            </div>
            <div ref={lastElementRef} />
          </div>
        </div>
      </div>

    </>
  );
}
