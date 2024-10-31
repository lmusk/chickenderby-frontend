import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import BootstrapTable from 'react-bootstrap-table-next';

import { formatCurrency, getUserName } from 'src/utils/utils';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import {
  chickenSelector, chickenTradeOffersCountSelector, chickenTradeOffersReachedSelector, chickenTradeOffersSelector, isFetchingChickenTradeOffersSelector,
} from 'src/store/chicken/selector';

import { IMAGES_URL } from 'src/constant/images';
import { useTranslation } from 'react-i18next';
import { getChickenTradeOffersRequest } from 'src/store/chicken/reducer';
import { exchangeRateSelector } from 'src/store/exchange/selector';
import { userWalletSelector } from 'src/store/userWallet/selector';
import { isCheckingMarketplaceAssignmentSelector } from 'src/store/marketplace/selector';
import { useMarketplaceContext } from 'src/contexts/marketplace';
import { ChickenImg } from 'src/components/chickenImg';
import { sortCaret } from 'src/components/sortCaret';
import { Link } from 'react-router-dom';

export function TradeOffers() {
  const dispatch = useDispatch();
  const { onCancelTradeOffer, onEditTradeOffer, onFulfillTradeOffer } = useMarketplaceContext();
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.CHICKEN_DETAILS.TRADE_OFFERS' });
  const isFetching = useSelector(isFetchingChickenTradeOffersSelector);
  const offers = useSelector(chickenTradeOffersSelector);
  const total = useSelector(chickenTradeOffersCountSelector);
  const isReached = useSelector(chickenTradeOffersReachedSelector);
  const chicken = useSelector(chickenSelector);
  const coinRate = useSelector(exchangeRateSelector);
  const userWallet = useSelector(userWalletSelector);
  const isChecking = useSelector(isCheckingMarketplaceAssignmentSelector);
  const isOwner = useMemo(() => userWallet?.id?.toLowerCase() === chicken?.userWalletId?.toLowerCase(), [userWallet, chicken]);
  const [sort, setSort] = useState<any>({ field: 'price', order: 'DESC' });

  const [page, setPage] = useState(1);
  const [limit] = useState(5);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isFetching) return;
    if (!isReached && chicken) {
      onFetchTradeOffers(page + 1);
    }
  }, isFetching);

  const onFetchTradeOffers = useCallback(
    (pageNumber: number) => {
      if (!chicken) {
        return;
      }

      setPage(pageNumber);
      dispatch(
        getChickenTradeOffersRequest({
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

  const onCancel = (offer) => {
    onCancelTradeOffer({
      marketItemId: offer.marketItemId,
      tradeOfferId: offer.id,
      nftContract: offer.nftContract,
      price: offer.price,
      tokensAttached: offer.tokensAttached,
    });
  };

  const openUpdateTradeOffer = (offer) => {
    onEditTradeOffer({
      marketItemId: offer.marketItemId,
      tradeOfferId: offer.id,
      nftContract: offer.nftContract,
      price: offer.price,
      tokensAttached: offer.tokensAttached,
    }, offer.marketItem);
  };

  const onFulfill = (offer) => {
    onFulfillTradeOffer({
      marketItemId: offer.marketItemId,
      tradeOfferId: offer.id,
      nftContract: offer.nftContract,
      price: offer.price,
      tokensAttached: offer.tokensAttached,
    });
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
    if (!isChecking) {
      onFetchTradeOffers(1);
    }
  }, [isChecking, dispatch, onFetchTradeOffers]);

  const columns = [
    {
      sort: true,
      sortCaret,
      dataField: 'price',
      class: 'price',
      text: t('PRICE'),
      formatter: (data: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return (
          <div className="price">
            <img className="weth-icon" src={IMAGES_URL.WETH} alt="" />
            <span className="mr-2">{`${row.price} (${formatCurrency(row.wethPrice * row.price)})`}</span>
            {row.tokenTradeOffers?.map((item) => (
              <Link key={item.chicken.id} to={`/chicken-profile/${item.chicken.id}/summary`}>
                <ChickenImg src={item.chicken.image} size={40} margin={5} />
              </Link>
            ))}
          </div>
        );
      },
    },
    {
      dataField: 'offerMaker',
      text: t('FROM'),
      formatter: (data: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return <Link to={`/chicken-profile/${row.offerMaker}`}>{getUserName(row.offerMaker, row.userWallet?.username)}</Link>;
      },
    },
    {
      dataField: 'id',
      text: '',
      class: 'actions-column',
      formatter: (data: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return (
          <div className="actions">
            {row.isOwner ? (
              <>
                <a className="btn btn-accept" onClick={() => onFulfill(row)}><span className="fa fa-check" /></a>
                <a className="btn btn-decline" onClick={() => onCancel(row)}><span className="fa fa-close" /></a>
              </>
            ) : row.offerMaker === row.userWalletId ? (
              <>
                <a className="btn btn-edit" onClick={() => openUpdateTradeOffer(row)}><span className="fa fa-edit" /></a>
                <a className="btn btn-decline" onClick={() => onCancel(row)}><span className="fa fa-close" /></a>
              </>
            ) : <></>}
          </div>
        );
      },
    },
  ];

  const offerList = useMemo(() => {
    const offerItems = offers.map((offer) => ({
      ...offer,
      isOwner,
      userWalletId: userWallet?.id,
      wethPrice: coinRate?.eth || 0,
    }));
    if (isFetching) {
      const loadings = [];
      const loadingCount = Math.min(!total ? limit : total - offerItems.length, limit);

      for (let i = 0; i < loadingCount; i += 1) {
        loadings.push({ id: `loading_${i}`, loading: true });
      }

      return [...offerItems, ...loadings];
    }

    return offerItems;
  }, [offers, isFetching, total, limit, isOwner, userWallet, coinRate]);

  return (
    <>
      <div className="table-responsive chicken-history chicken-trades">
        <div
          className="chicken-trades-collapse"
          data-target="#trades-offers"
          aria-controls="trades-offers"
          aria-expanded="true"
          aria-label="Toggle navigation"
          data-toggle="collapse"
        >
          <div
            className="chicken-trades-title"
          >
            {t('OFFERS')}
          </div>
        </div>
        <div id="trades-offers" className="collapse show">
          <BootstrapTable
            striped
            hover
            keyField="id"
            remote={{ sort: true }}
            onTableChange={handleTableChange}
            data={offerList}
            bordered={false}
            columns={columns}
            defaultSortDirection="asc"
            noDataIndication={() => (isFetching ? '' : t('NO_TRADE_OFFERS'))}
          />
          {offers.length > 0 && (<div ref={lastElementRef} />)}
        </div>
      </div>
    </>
  );
}
