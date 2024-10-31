import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet';
import {
  isLoggedInSelector,
} from 'src/store/userWallet/selector';
import { useTranslation } from 'react-i18next';
import { getClothingSetsRequest, getClothingsRequest } from 'src/store/clothing/reducer';
import {
  clothingLoadingSelector, clothingSetsSelector, clothingsReachedSelector, clothingsSelector, clothingsTotalSelector,
} from 'src/store/clothing/selector';
import ContentLoader from 'react-content-loader';
import chickenImage from 'src/assets/images/chicken.svg';

import { ChickenImg } from 'src/components/chickenImg';
import { Select } from 'src/components/select';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import { wearableSortList } from 'src/constant';
import { ClothingFilterModal } from 'src/modals/clothingFilterModal';

export function Clothings() {
  const dispatch = useDispatch();
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.MY_CLOTHINGS' });

  const isLoggedIn = useSelector(isLoggedInSelector);
  const clothings = useSelector(clothingsSelector);
  const total = useSelector(clothingsTotalSelector);
  const isReached = useSelector(clothingsReachedSelector);
  const isFetching = useSelector(clothingLoadingSelector);
  const clothingSets = useSelector(clothingSetsSelector);

  const [isOpenFilter, setOpenFilter] = useState(false);
  const [filter, setFilter] = useState<any>({});
  const [sort, setSort] = useState(wearableSortList[0]);
  const [page, setPage] = useState(1);
  const [limit] = useState(8);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isFetching || isReached) return;

    onFetchClothings(page + 1);
  }, isFetching);

  const onFetchClothings = useCallback((pageNumber) => {
    if (!isLoggedIn) {
      return;
    }

    const sortValue = sort.value;
    setPage(pageNumber);

    dispatch(getClothingsRequest({
      page: pageNumber,
      limit,
      sort: {
        field: sortValue.split('_')[0],
        order: sortValue.split('_')[1],
      },
      filter: JSON.stringify(filter),
    }));
  }, [dispatch, isLoggedIn, limit, filter, sort]);

  const onFilter = (value) => {
    setFilter(value);
    setOpenFilter(false);
  };

  const clearFilter = (param = 'all') => {
    const tmpFilter = filter;

    switch (param) {
      case 'all':
        setFilter({});
        break;
      default:
        delete tmpFilter[param];
        setFilter({ ...tmpFilter });

        break;
    }
  };

  useEffect(() => {
    onFetchClothings(1);
  }, [onFetchClothings]);

  useEffect(() => {
    dispatch(getClothingSetsRequest());
  }, [dispatch]);

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{t('TITLE')}</title>
      </Helmet>
      <div className="my-chickens">
        <div className="container">
          <div className="text-center">
            <h4 className="text-center">
              {t('YOU_HAVE', { count: total })}
              {clothings?.length > 1 ? 's' : ''}
            </h4>
          </div>
          <div className="flex justify-end">
            <Select
              value={sort}
              options={wearableSortList}
              isMulti={false}
              closeMenuOnSelect
              onChange={(value) => setSort(value)}
              minWidth={200}
            />
            <button
              type="button"
              className="btn btn-filters ml-3"
              onClick={() => setOpenFilter(true)}
            >
              <span className="fa fa-sliders" />
              {' '}
              {t('FILTERS')}
            </button>
          </div>
          <div className="row mt-3">
            <div className="col-sm-12 filter-btns">
              {filter?.name && (
                <div className="buttons d-inline-block">
                  <button className="btn" type="button">
                    {' '}
                    {t('NAME')}
                    {': '}
                    <span className="selected-text">
                      {' '}
                      {filter?.name}
                      {' '}
                    </span>
                    {' '}
                    <i
                      className="fa fa-times"
                      onClick={() => clearFilter('name')}
                    />
                  </button>
                </div>
              )}
              {filter?.type?.length > 0 && (
                <div className="buttons d-inline-block">
                  <button className="btn" type="button">
                    {' '}
                    {t('TYPE')}
                    {': '}
                    <span className="selected-text">
                      {' '}
                      {filter?.type.map((item) => item).join(', ')}
                      {' '}
                    </span>
                    {' '}
                    <i
                      className="fa fa-times"
                      onClick={() => clearFilter('type')}
                    />
                  </button>
                </div>
              )}
              {filter?.clothingSet?.length > 0 && (
                <div className="buttons d-inline-block">
                  <button className="btn" type="button">
                    {' '}
                    {t('SET')}
                    {': '}
                    <span className="selected-text">
                      {' '}
                      {filter?.clothingSet.map((item) => item).join(', ')}
                      {' '}
                    </span>
                    {' '}
                    <i
                      className="fa fa-times"
                      onClick={() => clearFilter('clothingSet')}
                    />
                  </button>
                </div>
              )}
              {filter?.ownerSupplyMin && (
                <div className="buttons d-inline-block">
                  <button className="btn" type="button">
                    {' '}
                    {t('OWN')}
                    {' '}
                    (
                    <span className="text-dark">{t('MIN')}</span>
                    ):
                    {' '}
                    <span className="selected-text">
                      {filter?.ownerSupplyMin}
                    </span>
                    {' '}
                    <i
                      className="fa fa-times"
                      onClick={() => clearFilter('ownerSupplyMin')}
                    />
                  </button>
                </div>
              )}
              {filter?.ownerSupplyMax && (
                <div className="buttons d-inline-block">
                  <button className="btn" type="button">
                    {' '}
                    {t('OWN')}
                    {' '}
                    (
                    <span className="text-dark">{t('MAX')}</span>
                    ):
                    {' '}
                    <span className="selected-text">
                      {filter?.ownerSupplyMax}
                    </span>
                    {' '}
                    <i
                      className="fa fa-times"
                      onClick={() => clearFilter('ownerSupplyMax')}
                    />
                  </button>
                </div>
              )}
              {filter?.maxSupplyMin && (
                <div className="buttons d-inline-block">
                  <button className="btn" type="button">
                    {' '}
                    {t('QTY')}
                    {' '}
                    (
                    <span className="text-dark">{t('MIN')}</span>
                    ):
                    {' '}
                    <span className="selected-text">
                      {filter?.maxSupplyMin}
                    </span>
                    {' '}
                    <i
                      className="fa fa-times"
                      onClick={() => clearFilter('maxSupplyMin')}
                    />
                  </button>
                </div>
              )}
              {filter?.maxSupplyMax && (
                <div className="buttons d-inline-block">
                  <button className="btn" type="button">
                    {' '}
                    {t('QTY')}
                    {' '}
                    (
                    <span className="text-dark">{t('MAX')}</span>
                    ):
                    {' '}
                    <span className="selected-text">
                      {filter?.maxSupplyMax}
                    </span>
                    {' '}
                    <i
                      className="fa fa-times"
                      onClick={() => clearFilter('maxSupplyMax')}
                    />
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="row mt-4 gy-3">
            {clothings.map((val) => (
              <div className="col-lg-3 col-md-4 col-sm-6" key={val.id}>
                <div className="coop-box">
                  {/* <img src={val.image} alt="" /> */}
                  {val.count > 1 && (
                    <div className="count-badge">
                      x
                      {val.count}
                    </div>
                  )}
                  <div>
                    <ChickenImg src={val.image} size="auto" />
                  </div>
                  <h3>
                    {val?.name}
                  </h3>
                  <div className="flex items-center">
                    <div className="flex-1">
                      <div className="clothing-info">{val?.type}</div>
                      <div className="clothing-info">{val?.clothingSet}</div>
                    </div>
                    <div className="availability">
                      {val?.totalSupply}
                      {' '}
                      /
                      {' '}
                      {val?.max}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {isFetching && (
              <>
                <div className="col-lg-3 col-md-4 col-sm-6">
                  <div className="coop-box">
                    <img className="chicken-loading" src={chickenImage} alt="" />
                    <ContentLoader viewBox="0 0 229 330" gradientRatio={1.2} backgroundColor="#d6d6d6">
                      <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                      <rect x="41" y="241" rx="5" ry="5" width="159" height="30" />
                      <rect x="10" y="285" rx="5" ry="5" width="50" height="18" />
                      <rect x="10" y="310" rx="5" ry="5" width="100" height="18" />
                      <rect x="189" y="299" rx="8" ry="8" width="40" height="18" />
                    </ContentLoader>
                  </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                  <div className="coop-box">
                    <img className="chicken-loading" src={chickenImage} alt="" />
                    <ContentLoader viewBox="0 0 229 330" gradientRatio={1.2} backgroundColor="#d6d6d6">
                      <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                      <rect x="41" y="241" rx="5" ry="5" width="159" height="30" />
                      <rect x="10" y="285" rx="5" ry="5" width="50" height="18" />
                      <rect x="10" y="310" rx="5" ry="5" width="100" height="18" />
                      <rect x="189" y="299" rx="8" ry="8" width="40" height="18" />
                    </ContentLoader>
                  </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                  <div className="coop-box">
                    <img className="chicken-loading" src={chickenImage} alt="" />
                    <ContentLoader viewBox="0 0 229 330" gradientRatio={1.2} backgroundColor="#d6d6d6">
                      <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                      <rect x="41" y="241" rx="5" ry="5" width="159" height="30" />
                      <rect x="10" y="285" rx="5" ry="5" width="50" height="18" />
                      <rect x="10" y="310" rx="5" ry="5" width="100" height="18" />
                      <rect x="189" y="299" rx="8" ry="8" width="40" height="18" />
                    </ContentLoader>
                  </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                  <div className="coop-box">
                    <img className="chicken-loading" src={chickenImage} alt="" />
                    <ContentLoader viewBox="0 0 229 330" gradientRatio={1.2} backgroundColor="#d6d6d6">
                      <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                      <rect x="41" y="241" rx="5" ry="5" width="159" height="30" />
                      <rect x="10" y="285" rx="5" ry="5" width="50" height="18" />
                      <rect x="10" y="310" rx="5" ry="5" width="100" height="18" />
                      <rect x="189" y="299" rx="8" ry="8" width="40" height="18" />
                    </ContentLoader>
                  </div>
                </div>
              </>
            )}
            <div ref={lastElementRef} />
          </div>
        </div>
      </div>
      <ClothingFilterModal
        clothingSets={clothingSets}
        open={isOpenFilter}
        filter={filter}
        onClose={() => setOpenFilter(false)}
        onFilter={onFilter}
      />
    </>
  );
}
