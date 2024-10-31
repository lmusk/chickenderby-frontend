import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { getMadeTradeOffersRequest } from 'src/store/marketplace/reducer';
import {
  isCheckingMarketplaceAssignmentSelector,
  isFetchingMarketplaceListSelector, madeOffersCountSelector, madeOffersReachedSelector, madeOffersSelector,
} from 'src/store/marketplace/selector';
import { isLoggedInSelector } from 'src/store/userWallet/selector';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import BootstrapTable from 'react-bootstrap-table-next';
import { IMAGES_URL } from 'src/constant/images';
import { ChickenImg } from 'src/components/chickenImg';
import { Link } from 'react-router-dom';
import { getChickenName } from 'src/utils/chicken';
import { useMarketplaceContext } from 'src/contexts/marketplace';
import { getUserName } from 'src/utils/utils';

export function MadeOffers() {
  const dispatch = useDispatch();
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.MARKETPLACE' });
  const { onEditTradeOffer, onCancelTradeOffer } = useMarketplaceContext();
  const isChecking = useSelector(isCheckingMarketplaceAssignmentSelector);
  const isFetching = useSelector(isFetchingMarketplaceListSelector);
  const isReached = useSelector(madeOffersReachedSelector);
  const offers = useSelector(madeOffersSelector);
  const total = useSelector(madeOffersCountSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);

  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isFetching || isReached) return;

    onFetchTradeOffers(page + 1);
  }, isFetching);

  const onFetchTradeOffers = useCallback(
    (pageNumber: number) => {
      setPage(pageNumber);

      dispatch(
        getMadeTradeOffersRequest({
          page: pageNumber,
          limit,
        }),
      );
    },
    [dispatch, limit],
  );

  useEffect(() => {
    onFetchTradeOffers(1);
  }, [onFetchTradeOffers, isLoggedIn, isChecking]);

  const columns = [
    {
      dataField: 'price',
      text: t('OFFER'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return (
          <div className="flex items-center justify-center">
            <img src={IMAGES_URL.WETH} alt="" className="weth-icon" />
            <div className="ml-2 mr-2">{row.price}</div>
            {row.tokenTradeOffers?.map((offer) => (
              <Link to={`/chicken-profile/${offer.chicken.id}/summary`} key={offer.chicken.id}>
                <ChickenImg margin={5} src={offer.chicken.image} size={40} key={offer.chicken.id} />
              </Link>
            ))}
          </div>
        );
      },
    },
    {
      dataField: 'chicken',
      text: t('CHICKEN'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return (
          <Link to={`/chicken-profile/${row.marketItem.chicken.id}/trades`} className="flex items-center justify-center">
            <ChickenImg margin={10} src={row.marketItem.chicken.image} size={40} />
            <div
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{
                __html: getChickenName(row.marketItem.chicken, true),
              }}
            />
          </Link>
        );
      },
    },
    {
      dataField: 'marketItem',
      text: t('TO'),
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return <Link to={`/chicken-profile/${row.marketItem.seller}`}>{getUserName(row.marketItem.seller, row.marketItem.sellerUserWallet?.username)}</Link>;
      },
    },
    {
      dataField: 'action',
      text: '',
      formatter: (cellContent: any, row: any) => {
        if (row.loading) {
          return <div className="loading-column" />;
        }

        return (
          <div className="offer-buttons flex items-center justify-end">
            <button
              type="button"
              className="btn btn-accept mr-2"
              onClick={() => onEditTradeOffer({
                marketItemId: row.marketItemId,
                tradeOfferId: row.id,
                nftContract: row.nftContract,
                price: row.price,
                tokensAttached: row.tokensAttached,
              }, row.marketItem)}
            >
              <span className="fa fa-edit" />
            </button>
            <button
              type="button"
              className="btn btn-cancel"
              onClick={() => onCancelTradeOffer({
                marketItemId: row.marketItemId,
                tradeOfferId: row.id,
                nftContract: row.nftContract,
                price: row.price,
                tokensAttached: row.tokensAttached,
              })}
            >
              <span className="fa fa-close" />

            </button>
          </div>
        );
      },
    },
  ];

  const offerList = useMemo(() => {
    if (isFetching) {
      const loadings = [];
      const loadingCount = Math.min(!total ? 10 : total - offers.length, 10);

      for (let i = 0; i < loadingCount; i += 1) {
        loadings.push({ id: `loading_${i}`, loading: true });
      }

      return [...offers, ...loadings];
    }

    return offers;
  }, [offers, isFetching, total]);

  return (
    <>
      <div className="table-responsive">
        <BootstrapTable
          striped
          hover
          keyField="id"
          remote={{ sort: true }}
          data={offerList}
          bordered={false}
          columns={columns}
          defaultSortDirection="asc"
          noDataIndication={() => (isFetching ? '' : t('NO_RESULT'))}
        />
      </div>
      <div ref={lastElementRef} />
    </>
  );
}
