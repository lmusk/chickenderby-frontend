import React, {
  useCallback, useEffect, useMemo, useRef, useState,
} from 'react';
import ReactSelect from 'react-select';
import Collapsible from 'react-collapsible';
import Slider from 'rc-slider';
import * as _ from 'lodash';
import { isMobile } from 'react-device-detect';

import {
  accessories,
  backgrounds,
  beaks,
  chickenMarketSortList,
  colors,
  combs,
  wattles,
  eyes,
  genders,
  heritages,
  peckingOrders,
  stocks,
  stripes,
  legs,
  talents,
  tradeTypes,
  MarketplaceTradeType,
} from 'src/constant';
import { useThemeContext } from 'src/contexts/theme';
import { IMAGES_URL } from 'src/constant/images';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  chickenMarketItemsCountSelector,
  chickenMarketItemsReachedSelector,
  chickenMarketItemsSelector,
  isCheckingMarketplaceAssignmentSelector,
  isFetchingMarketplaceListSelector,
  // marketPlaceStatusSelector,
} from 'src/store/marketplace/selector';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import {
  getChickenMarketItemsRequest,
} from 'src/store/marketplace/reducer';
import { ChickenImg } from 'src/components/chickenImg';
import { getChickenName } from 'src/utils/chicken';
import chickenImage from 'src/assets/images/chicken.svg';
import ContentLoader from 'react-content-loader';
import { Link } from 'react-router-dom';
import { useDebounce } from 'src/uses';
import { useMarketplaceContext } from 'src/contexts/marketplace';

const CHICKEN_MARKETS_FILTERS_STORAGE = 'CHICKEN_MARKETS_FILTERS_STORAGE';

const rangeLimit: any = {
  priceUsdMin: 0,
  priceUsdMax: 400000,
  priceWethMin: 0,
  priceWethMax: 100,
  perfectionMin: 90,
  perfectionMax: 100,
  racesMin: 0,
  racesMax: 9999,
  placedMin: 0,
  placedMax: 9999,
  placedPercentageMin: 0,
  placedPercentageMax: 100,
  firstPlacedPercentageMin: 0,
  firstPlacedPercentageMax: 100,
  earningsMin: 0,
  earningsMax: 100000,
};

export function ChickenMarkets() {
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.MARKETPLACE' });
  const { themeColors } = useThemeContext();
  const { onPurchaseMarketItem } = useMarketplaceContext();
  const dispatch = useDispatch();
  const isFetching = useSelector(isFetchingMarketplaceListSelector);
  const isReached = useSelector(chickenMarketItemsReachedSelector);
  const marketItems = useSelector(chickenMarketItemsSelector);
  const total = useSelector(chickenMarketItemsCountSelector);
  // const marketPlaceStatus = useSelector(marketPlaceStatusSelector);
  const isCheckingMarketPlace = useSelector(isCheckingMarketplaceAssignmentSelector);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [sort, setSort] = useState(chickenMarketSortList[0]);
  // const [displayType, setDisplayType] = useState<'list' | 'grid'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [isUSD, setIsUSD] = useState(false);
  const [filters, setFilters] = useState<any>({});
  const [isReady, setIsReady] = useState(false);
  const [isHeaderTop, setIsHeaderTop] = useState(false);
  const headerRef = useRef<any>();
  const cleanedFilters = useMemo<any>(() => Object.entries(filters).reduce((result, [key, value]) => {
    if (value === undefined || rangeLimit[key] === value) {
      return result;
    }

    return {
      ...result,
      [key]: value,
    };
  }, {}), [filters]);

  const hasFilter = useMemo(() => Object.values(cleanedFilters).filter((value) => (_.isArray(value) ? value.length > 0 : _.isNumber(value))).length > 0, [cleanedFilters]);

  const debouncedFilters = useDebounce(cleanedFilters, 1000);

  const loadingElements = useMemo(() => {
    const count = isFetching ? Math.min(!total ? limit : total - marketItems.length, limit) : 0;
    const r = [];
    for (let i = 0; i < count; i += 1) {
      r.push(i);
    }
    return r;
  }, [isFetching, total, marketItems, limit]);

  const onChangeFilter = (
    key: string,
    value: string | number | boolean | number[],
    type: 'range' | 'single' | 'array',
  ) => {
    let property: any;
    if (type === 'array') {
      property = _.cloneDeep(filters[key] || []);
      const index = property.findIndex((p) => p === value);
      if (index > -1) {
        property.splice(index, 1);
      } else {
        property.push(value);
      }

      setFilters({
        ...filters,
        [key]: property,
      });

      return;
    }

    if (type === 'range') {
      setFilters({
        ...filters,
        [`${key}Min`]: value[0],
        [`${key}Max`]: value[1],
      });

      return;
    }

    setFilters({
      ...filters,
      [key]: value,
    });
  };

  const onChangeRangeValue = (key: string, value: number | string, min: number, max: number) => {
    if (Number(value) < 0 || Number(value) > max) {
      return;
    }

    setFilters({
      ...filters,
      [key]: value,
    });
  };

  const onClearFilter = (key: string) => {
    const clonedFilters = _.cloneDeep(filters);
    delete clonedFilters[key];
    setFilters(clonedFilters);
  };

  const onClearArrayFilter = (key: string, index: number) => {
    const clonedFilters = _.cloneDeep(filters);
    clonedFilters[key]?.splice(index, 1);
    setFilters(clonedFilters);
  };

  const onBuyChicken = (chicken, e) => {
    e.preventDefault();

    if (!chicken.lastActiveMarketItem) {
      return;
    }

    onPurchaseMarketItem({
      marketItemId: chicken.lastActiveMarketItem.id,
      nftContract: chicken.lastActiveMarketItem.nftContract,
      tokenId: chicken.lastActiveMarketItem.tokenId,
      price: chicken.lastActiveMarketItem.price,
      usdPrice: chicken.lastActiveMarketItem.usdPrice,
      minimum: chicken.lastActiveMarketItem.minimum,
      tradeType: chicken.lastActiveMarketItem.tradeType,
    });
  };

  const onResetFilter = () => {
    setFilters({});
  };

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isFetching || isReached) return;

    onFetchMarketItems(page + 1);
  }, isFetching);

  const onFetchMarketItems = useCallback(
    (pageNumber: number) => {
      if (isCheckingMarketPlace || !isReady) {
        return;
      }

      setPage(pageNumber);
      const sortValue = sort.value;
      const filter = _.cloneDeep(debouncedFilters);

      if (isUSD) {
        delete filter.priceWethMin;
        delete filter.priceWethMax;
      } else {
        delete filter.priceUsdMin;
        delete filter.priceUsdMax;
      }

      dispatch(
        getChickenMarketItemsRequest({
          page: pageNumber,
          limit,
          sort: {
            field: sortValue.split('_')[0],
            order: sortValue.split('_')[1],
          },
          filter: JSON.stringify(filter),
        }),
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dispatch, limit, isCheckingMarketPlace, sort, debouncedFilters, isUSD],
  );

  const onRefresh = () => {
    window.scrollTo({ top: 0 });
    onFetchMarketItems(1);
  };

  useEffect(() => {
    onFetchMarketItems(1);
  }, [onFetchMarketItems]);

  // useEffect(() => {
  //   dispatch(getMarketplaceStatusRequest(CHICKEN_CONTRACT_ADDRESS));
  // }, [dispatch]);

  const handleScroll = () => {
    const rect = headerRef.current.getBoundingClientRect();

    setIsHeaderTop(rect.top < 0);
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [debouncedFilters, isUSD, sort]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const storedFilterString = localStorage.getItem(CHICKEN_MARKETS_FILTERS_STORAGE);

    if (storedFilterString) {
      setFilters(JSON.parse(storedFilterString));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CHICKEN_MARKETS_FILTERS_STORAGE, JSON.stringify(filters));
    setIsReady(true);
  }, [filters]);

  return (
    <>
      <div className={`filter-bar ${showFilters ? 'show' : ''}`} onClick={() => setShowFilters(false)}>
        <div className="filter-bar-overflow" onClick={(e) => e.stopPropagation()}>
          <div className="filter-reset">
            <a className="filter-text">
              <span className="fa fa-filter" />
              {' '}
              {t('FILTER')}
            </a>
            {hasFilter && (
              <a className="reset-text" onClick={onResetFilter}>
                {t('RESET')}
              </a>
            )}
          </div>
          <div className="panel-group">
            <Collapsible
              trigger={t('LISTING_TYPE')}
              transitionTime={100}
              triggerTagName="div"
              contentInnerClassName="p-3"
            >
              {tradeTypes.map((item) => (
                <div className="custom-checkbox" key={item.value}>
                  <label>
                    <input
                      type="checkbox"
                      value={item.value}
                      checked={filters.tradeTypes?.includes(item.value)}
                      onClick={() => onChangeFilter('tradeTypes', item.value, 'array')}
                    />
                    {item.label}
                  </label>
                </div>
              ))}
            </Collapsible>
            <Collapsible transitionTime={100} trigger="Price" triggerTagName="div">
              <div className="row boxed">
                <div className="col-6" onClick={() => setIsUSD(true)}>
                  <input type="radio" id="android" name="price" value="USD" checked={isUSD} />
                  <label htmlFor="android">
                    {' '}
                    <img src={IMAGES_URL.ICONS.ICON_DOLLAR} alt="" />
                    {' '}
                    USD
                  </label>
                </div>
                <div className="col-6" onClick={() => setIsUSD(false)}>
                  <input
                    type="radio"
                    id="ios"
                    name="price"
                    value="iOS Development"
                    checked={!isUSD}
                  />
                  <label htmlFor="ios">
                    <img src={IMAGES_URL.WETH} alt="" />
                    {' '}
                    ETH
                    {' '}
                  </label>
                </div>
                {isUSD ? (
                  <>
                    <div className="col-12">
                      <Slider
                        onChange={(value: number[]) => onChangeFilter('priceUsd', value, 'range')}
                        value={[filters.priceUsdMin ?? rangeLimit.priceUsdMin, filters.priceUsdMax ?? rangeLimit.priceUsdMax]}
                        range
                        min={rangeLimit.priceUsdMin}
                        max={rangeLimit.priceUsdMax}
                        step={0.01}
                        allowCross={false}
                      />
                    </div>
                    <div className="col-6 mt-2">
                      <input
                        type="number"
                        value={filters.priceUsdMin ?? rangeLimit.priceUsdMin}
                        min={rangeLimit.priceUsdMin}
                        placeholder={t('MIN')}
                        max={filters.priceUsdMax || rangeLimit.priceUsdMax}
                        onChange={(e) => onChangeRangeValue(
                          'priceUsdMin',
                          e.target.value ? Number(e.target.value) : '',
                          rangeLimit.priceUsdMin,
                          filters.priceUsdMax || rangeLimit.priceUsdMax,
                        )}
                        className="form-control amount_min100"
                      />
                    </div>
                    <div className="col-6 mt-2">
                      <input
                        type="number"
                        value={filters.priceUsdMax ?? rangeLimit.priceUsdMax}
                        min={filters.priceUsdMin}
                        max={rangeLimit.priceUsdMax}
                        placeholder={t('MAX')}
                        onChange={(e) => onChangeRangeValue(
                          'priceUsdMax',
                          e.target.value ? Number(e.target.value) : '',
                          filters.priceUsdMin || rangeLimit.priceUsdMin,
                          rangeLimit.priceUsdMax,
                        )}
                        className="form-control amount_max100"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="col-12">
                      <Slider
                        onChange={(value: number[]) => onChangeFilter('priceWeth', value, 'range')}
                        value={[filters.priceWethMin ?? rangeLimit.priceWethMin, filters.priceWethMax ?? rangeLimit.priceWethMax]}
                        range
                        min={rangeLimit.priceWethMin}
                        max={rangeLimit.priceWethMax}
                        step={0.01}
                        allowCross={false}
                      />
                    </div>
                    <div className="col-6 mt-2">
                      <input
                        type="number"
                        value={filters.priceWethMin ?? rangeLimit.priceWethMin}
                        min={rangeLimit.priceWethMin}
                        max={filters.priceWethMax || rangeLimit.priceWethMax}
                        placeholder={t('MIN')}
                        onChange={(e) => onChangeRangeValue(
                          'priceWethMin',
                          e.target.value ? Number(e.target.value) : '',
                          rangeLimit.priceWethMin,
                          filters.priceWethMax ?? rangeLimit.priceWethMax,
                        )}
                        className="form-control amount_min100"
                      />
                    </div>
                    <div className="col-6 mt-2">
                      <input
                        type="number"
                        value={filters.priceWethMax ?? rangeLimit.priceWethMax}
                        min={filters.priceWethMin}
                        max={rangeLimit.priceWethMax}
                        placeholder={t('MAX')}
                        onChange={(e) => onChangeRangeValue(
                          'priceWethMax',
                          e.target.value ? Number(e.target.value) : '',
                          filters.priceWethMin ?? rangeLimit.priceWethMin,
                          rangeLimit.priceWethMax,
                        )}
                        className="form-control amount_max100"
                      />
                    </div>
                  </>
                )}
              </div>
            </Collapsible>
            <Collapsible
              trigger={t('KEY_TRAITS')}
              transitionTime={100}
              triggerTagName="div"
              contentInnerClassName="pt-2"
            >
              <Collapsible
                trigger={t('HERITAGE')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {heritages.map((item) => (
                  <div className="custom-checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.heritage?.includes(item.value)}
                        onClick={() => onChangeFilter('heritage', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('PERFECTION')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                <Slider
                  onChange={(value: number[]) => onChangeFilter('perfection', value, 'range')}
                  value={[filters.perfectionMin ?? rangeLimit.perfectionMin, filters.perfectionMax ?? rangeLimit.perfectionMax]}
                  range
                  min={rangeLimit.perfectionMin}
                  max={rangeLimit.perfectionMax}
                  allowCross={false}
                />
                <div className="row mt-2">
                  <div className="col-6">
                    <input
                      type="number"
                      value={filters.perfectionMin ?? rangeLimit.perfectionMin}
                      min={rangeLimit.perfectionMin}
                      placeholder={t('MIN')}
                      max={filters.perfectionMax ?? rangeLimit.perfectionMax}
                      onChange={(e) => onChangeRangeValue('perfectionMin', e.target.value ? Number(e.target.value) : '', rangeLimit.perfectionMin, filters.perfectionMax ?? rangeLimit.perfectionMax)}
                      className="form-control amount_min100"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="number"
                      value={filters.perfectionMax ?? rangeLimit.perfectionMax}
                      min={filters.perfectionMin ?? rangeLimit.perfectionMin}
                      max={rangeLimit.perfectionMax}
                      placeholder={t('MAX')}
                      onChange={(e) => onChangeRangeValue('perfectionMax', e.target.value ? Number(e.target.value) : '', filters.perfectionMin ?? rangeLimit.perfectionMin, rangeLimit.perfectionMax)}
                      className="form-control amount_max100"
                    />
                  </div>
                </div>
              </Collapsible>
              <Collapsible
                trigger={t('STOCK')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {stocks.map((item) => (
                  <div className="custom-checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.stock?.includes(item.value)}
                        onClick={() => onChangeFilter('stock', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('TALENT')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {talents.map((item) => (
                  <div className="custom-checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.talent?.includes(item.value)}
                        onClick={() => onChangeFilter('talent', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
            </Collapsible>
            <Collapsible
              trigger={t('RACE_PERFORMANCE')}
              transitionTime={100}
              triggerTagName="div"
              contentInnerClassName="pt-2"
            >
              <Collapsible
                trigger={t('PECKING_ORDER')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {peckingOrders.map((item) => (
                  <div className="custom-checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.peckingOrder?.includes(item.value)}
                        onClick={() => onChangeFilter('peckingOrder', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('RACES')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                <Slider
                  onChange={(value: number[]) => onChangeFilter('races', value, 'range')}
                  value={[filters.racesMin ?? rangeLimit.racesMin, filters.racesMax ?? rangeLimit.racesMax]}
                  range
                  min={rangeLimit.racesMin}
                  max={rangeLimit.racesMax}
                  allowCross={false}
                />
                <div className="row mt-2">
                  <div className="col-6">
                    <input
                      type="number"
                      value={filters.racesMin ?? rangeLimit.racesMin}
                      min={rangeLimit.racesMin}
                      max={filters.racesMax ?? rangeLimit.racesMax}
                      placeholder={t('MIN')}
                      onChange={(e) => onChangeRangeValue(
                        'racesMin',
                        e.target.value ? Number(e.target.value) : '',
                        rangeLimit.racesMin,
                        filters.racesMax ?? rangeLimit.racesMax,
                      )}
                      className="form-control amount_min100"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="number"
                      value={filters.racesMax ?? rangeLimit.racesMax}
                      min={filters.racesMin ?? rangeLimit.racesMin}
                      placeholder={t('MAX')}
                      max={rangeLimit.racesMax}
                      onChange={(e) => onChangeRangeValue(
                        'racesMax',
                        e.target.value ? Number(e.target.value) : '',
                        filters.racesMin ?? rangeLimit.racesMin,
                        rangeLimit.racesMax,
                      )}
                      className="form-control amount_max100"
                    />
                  </div>
                </div>
              </Collapsible>
              <Collapsible
                trigger={t('PODIUMS')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                <Slider
                  onChange={(value: number[]) => onChangeFilter('placed', value, 'range')}
                  value={[filters.placedMin ?? rangeLimit.placedMin, filters.placedMax ?? rangeLimit.placedMax]}
                  range
                  min={rangeLimit.placedMin}
                  max={rangeLimit.placedMax}
                  allowCross={false}
                />
                <div className="row mt-2">
                  <div className="col-6">
                    <input
                      type="number"
                      value={filters.placedMin ?? rangeLimit.placedMin}
                      min={rangeLimit.placedMin}
                      max={filters.placedMax ?? rangeLimit.placedMax}
                      placeholder={t('MIN')}
                      onChange={(e) => onChangeRangeValue(
                        'placedMin',
                        e.target.value ? Number(e.target.value) : '',
                        rangeLimit.placedMin,
                        filters.placedMax ?? rangeLimit.placedMax,
                      )}
                      className="form-control amount_min100"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="number"
                      value={filters?.placedMax ?? rangeLimit.placedMax}
                      min={filters.placedMin ?? rangeLimit.placedMin}
                      max={rangeLimit.placedMax}
                      placeholder={t('MAX')}
                      onChange={(e) => onChangeRangeValue(
                        'placedMax',
                        e.target.value ? Number(e.target.value) : '',
                        filters.placedMin ?? rangeLimit.placedMin,
                        rangeLimit.placedMax,
                      )}
                      className="form-control amount_max100"
                    />
                  </div>
                </div>
              </Collapsible>
              <Collapsible
                trigger={t('PODIUM_PERCENTAGE')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                <Slider
                  onChange={(value: number[]) => onChangeFilter('placedPercentage', value, 'range')}
                  value={[filters.placedPercentageMin ?? rangeLimit.placedPercentageMin, filters.placedPercentageMax ?? rangeLimit.placedPercentageMax]}
                  range
                  min={rangeLimit.placedPercentageMin}
                  max={rangeLimit.placedPercentageMax}
                  allowCross={false}
                  step={0.1}
                />
                <div className="row mt-2">
                  <div className="col-6">
                    <input
                      type="number"
                      value={filters.placedPercentageMin ?? rangeLimit.placedPercentageMin}
                      min={rangeLimit.placedPercentageMin}
                      placeholder={t('MIN')}
                      max={filters.placedPercentageMax ?? rangeLimit.placedPercentageMax}
                      onChange={(e) => onChangeRangeValue(
                        'placedPercentageMin',
                        e.target.value ? Number(e.target.value) : '',
                        rangeLimit.placedPercentageMin,
                        filters.placedPercentageMax ?? rangeLimit.placedPercentageMax,
                      )}
                      className="form-control amount_min100"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="number"
                      value={filters.placedPercentageMax ?? rangeLimit.placedPercentageMax}
                      min={filters.placedPercentageMin ?? rangeLimit.placedPercentageMin}
                      max={rangeLimit.placedPercentageMax}
                      placeholder={t('MAX')}
                      onChange={(e) => onChangeRangeValue(
                        'placedPercentageMax',
                        e.target.value ? Number(e.target.value) : '',
                        filters.placedPercentageMin ?? rangeLimit.placedPercentageMin,
                        rangeLimit.placedPercentageMax,
                      )}
                      className="form-control amount_max100"
                    />
                  </div>
                </div>
              </Collapsible>
              <Collapsible
                trigger={t('FIRST_WIN_PERCENTAGE')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                <Slider
                  onChange={(value: number[]) => onChangeFilter('firstPlacedPercentage', value, 'range')}
                  value={[filters.firstPlacedPercentageMin ?? rangeLimit.firstPlacedPercentageMin, filters.firstPlacedPercentageMax ?? rangeLimit.firstPlacedPercentageMax]}
                  range
                  min={rangeLimit.firstPlacedPercentageMin}
                  max={rangeLimit.firstPlacedPercentageMax}
                  allowCross={false}
                  step={0.1}
                />
                <div className="row mt-2">
                  <div className="col-6">
                    <input
                      type="number"
                      value={filters.firstPlacedPercentageMin ?? rangeLimit.firstPlacedPercentageMin}
                      min={rangeLimit.firstPlacedPercentageMin}
                      max={filters.firstPlacedPercentageMax ?? rangeLimit.firstPlacedPercentageMax}
                      placeholder={t('MIN')}
                      onChange={(e) => onChangeRangeValue(
                        'firstPlacedPercentageMin',
                        e.target.value ? Number(e.target.value) : '',
                        rangeLimit.firstPlacedPercentageMin,
                        filters.firstPlacedPercentageMax ?? rangeLimit.firstPlacedPercentageMax,
                      )}
                      className="form-control amount_min100"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="number"
                      value={filters.firstPlacedPercentageMax ?? rangeLimit.firstPlacedPercentageMax}
                      min={filters.firstPlacedPercentageMin ?? rangeLimit.firstPlacedPercentageMin}
                      max={rangeLimit.firstPlacedPercentageMax}
                      placeholder={t('MAX')}
                      onChange={(e) => onChangeRangeValue(
                        'firstPlacedPercentageMax',
                        e.target.value ? Number(e.target.value) : '',
                        filters.firstPlacedPercentageMin ?? rangeLimit.firstPlacedPercentageMin,
                        rangeLimit.firstPlacedPercentageMax,
                      )}
                      className="form-control amount_max100"
                    />
                  </div>
                </div>
              </Collapsible>
              <Collapsible
                trigger={t('WINNINGS')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                <Slider
                  onChange={(value: number[]) => onChangeFilter('earnings', value, 'range')}
                  value={[filters.earningsMin ?? rangeLimit.earningsMin, filters.earningsMax ?? rangeLimit.earningsMax]}
                  range
                  min={rangeLimit.earningsMin}
                  max={rangeLimit.earningsMax}
                  allowCross={false}
                  step={0.1}
                />
                <div className="row mt-2">
                  <div className="col-6">
                    <input
                      type="number"
                      value={filters.earningsMin ?? rangeLimit.earningsMin}
                      min={rangeLimit.earningsMin}
                      max={filters.earningsMax ?? rangeLimit.earningsMax}
                      placeholder={t('MIN')}
                      onChange={(e) => onChangeRangeValue(
                        'earningsMin',
                        e.target.value ? Number(e.target.value) : '',
                        rangeLimit.earningsMin,
                        filters.earningsMax ?? rangeLimit.earningsMax,
                      )}
                      className="form-control amount_min100"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="number"
                      value={filters.earningsMax ?? rangeLimit.earningsMax}
                      min={filters.earningsMin ?? rangeLimit.earningsMin}
                      max={rangeLimit.earningsMax}
                      placeholder={t('MAX')}
                      onChange={(e) => onChangeRangeValue(
                        'earningsMax',
                        e.target.value ? Number(e.target.value) : '',
                        filters.earningsMin ?? rangeLimit.earningsMin,
                        rangeLimit.earningsMax,
                      )}
                      className="form-control amount_max100"
                    />
                  </div>
                </div>
              </Collapsible>
            </Collapsible>
            <Collapsible
              trigger={t('APPEARANCE')}
              triggerTagName="div"
              transitionTime={100}
              contentInnerClassName="pt-2"
            >
              <Collapsible
                trigger={t('GENDER')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {genders.map((item) => (
                  <div className="custom-checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.gender?.includes(item.value)}
                        onClick={() => onChangeFilter('gender', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('BASE_BODY')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {colors.map((item) => (
                  <div className="custom-checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.baseBody?.includes(item.value)}
                        onClick={() => onChangeFilter('baseBody', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('EYES')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {eyes.map((item) => (
                  <div className="custom-checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.eyesType?.includes(item.value)}
                        onClick={() => onChangeFilter('eyesType', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('COMB')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {combs.map((item) => (
                  <div className="custom-checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.combColor?.includes(item.value)}
                        onClick={() => onChangeFilter('combColor', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('WATTLE')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {wattles.map((item) => (
                  <div className="custom-checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.wattleColor?.includes(item.value)}
                        onClick={() => onChangeFilter('wattleColor', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('BEAK')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {beaks.map((item) => (
                  <div className="custom-checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.beakColor?.includes(item.value)}
                        onClick={() => onChangeFilter('beakColor', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('BEAK_ACCESSORY')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {accessories.map((item) => (
                  <div className="custom-checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.beakAccessory?.includes(item.value)}
                        onClick={() => onChangeFilter('beakAccessory', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('BACKGROUND')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {backgrounds.map((item) => (
                  <div className="custom-checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.background?.includes(item.value)}
                        onClick={() => onChangeFilter('background', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('STRIPES')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {stripes.map((item) => (
                  <div className="custom-checkbox" key={item.label}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.label}
                        checked={filters.stripes?.includes(item.value)}
                        onClick={() => onChangeFilter('stripes', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('LEGS')}
                transitionTime={100}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-3"
              >
                {legs.map((item) => (
                  <div className="custom-checkbox" key={item.label}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.label}
                        checked={filters.legs?.includes(item.value)}
                        onClick={() => onChangeFilter('legs', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
            </Collapsible>
          </div>
        </div>
      </div>
      <div className="chickens-listing">
        <div className={`chickens-listing-header ${isHeaderTop ? 'top' : ''}`} ref={headerRef}>
          {/* <div className="listing-status">
            <div className="status-item">
              <h3>{formatNumber(marketPlaceStatus?.totalSupply || 0, '0,0')}</h3>
              <p>{t('CHICKENS')}</p>
            </div>
            <div className="status-item">
              <h3>{formatNumber(marketPlaceStatus?.numberOfOwners || 0)}</h3>
              <p>{t('OWNERS')}</p>
            </div>
            <div className="status-item">
              <h3>
                <img src={IMAGES_URL.WETH} alt="" />
                {' '}
                {marketPlaceStatus?.floorPrice || 0}
              </h3>
              <p>{t('FLOOR_PRICE')}</p>
            </div>
            <div className="status-item">
              <h3>
                <img src={IMAGES_URL.WETH} alt="" />
                {' '}
                {normalizeNumber(marketPlaceStatus?.totalVolume, 2)}
              </h3>
              <p>{t('TOTAL_VOLUME')}</p>
            </div>
            <div className="status-item">
              <h3>{formatNumber(marketPlaceStatus?.totalTrades || 0)}</h3>
              <p>{t('TOTAL_TRADES')}</p>
            </div>
          </div> */}
          <h4>
            The single convenient location for all purchases in the Chicken Derby Universe

          </h4>
          <div className="main-filter flex">
            <div className="menu-wrap">
              <div className="grid-button">
                <a onClick={() => setShowFilters(!showFilters)} className="btn btn-default">
                  <span className="fa fa-sliders" />
                </a>
              </div>
              <div className="grid-button">
                <a onClick={() => onRefresh()} className="btn btn-default">
                  <span className="fa fa-rotate-right" />
                </a>
              </div>
              {/* {`${formatNumber(total, '0,0')} Chickens`} */}
            </div>
            <div className="filter-items-wrap flex-1 flex items-center">
              {cleanedFilters.tradeTypes?.map((type, index) => {
                const typeName = tradeTypes.find((item) => item.value === type)?.label;
                return (
                  <div className="filter-item" key={type}>
                    <span>{`${t('LISTING_TYPE')}: `}</span>
                    {typeName}
                    <i
                      className="fa fa-times"
                      onClick={() => onClearArrayFilter('tradeTypes', index)}
                    />
                  </div>
                );
              })}
              {!isUSD && _.isNumber(cleanedFilters.priceWethMin) && (
                <div className="filter-item">
                  <span>{`${t('PRICE')} ${t('MIN')}: `}</span>
                  {`${cleanedFilters.priceWethMin} ETH`}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('priceWethMin')}
                  />
                </div>
              )}
              {!isUSD && _.isNumber(cleanedFilters.priceWethMax) && (
                <div className="filter-item">
                  <span>{`${t('PRICE')} ${t('MAX')}: `}</span>
                  {`${cleanedFilters.priceWethMax} ETH`}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('priceWethMax')}
                  />
                </div>
              )}
              {isUSD && _.isNumber(cleanedFilters.priceUsdMin) && (
                <div className="filter-item">
                  <span>{`${t('PRICE')} ${t('MIN')}: `}</span>
                  {`${cleanedFilters.priceUsdMin} USD`}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('priceUsdMin')}
                  />
                </div>
              )}
              {isUSD && _.isNumber(cleanedFilters.priceUsdMax) && (
                <div className="filter-item">
                  <span>{`${t('PRICE')} ${t('MAX')}: `}</span>
                  {`${cleanedFilters.priceUsdMax} USD`}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('priceUsdMax')}
                  />
                </div>
              )}
              {cleanedFilters.heritage?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('HERITAGE')}: `}</span>
                  {value}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('heritage', index)}
                  />
                </div>
              ))}
              {_.isNumber(cleanedFilters.perfectionMin) && (
                <div className="filter-item">
                  <span>{`${t('PERFECTION')} ${t('MIN')}: `}</span>
                  {`${cleanedFilters.perfectionMin} %`}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('perfectionMin')}
                  />
                </div>
              )}
              {_.isNumber(cleanedFilters.perfectionMax) && (
                <div className="filter-item">
                  <span>{`${t('PERFECTION')} ${t('MAX')}: `}</span>
                  {`${cleanedFilters.perfectionMax} %`}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('perfectionMax')}
                  />
                </div>
              )}
              {cleanedFilters.stock?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('STOCK')}: `}</span>
                  {value}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('stock', index)}
                  />
                </div>
              ))}
              {cleanedFilters.talent?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('TALENT')}: `}</span>
                  {value}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('talent', index)}
                  />
                </div>
              ))}
              {cleanedFilters.peckingOrder?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('PECKING_ORDER')}: `}</span>
                  {value}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('peckingOrder', index)}
                  />
                </div>
              ))}
              {_.isNumber(cleanedFilters.racesMin) && (
                <div className="filter-item">
                  <span>{`${t('RACES')} ${t('MIN')}: `}</span>
                  {cleanedFilters.racesMin}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('racesMin')}
                  />
                </div>
              )}
              {_.isNumber(cleanedFilters.racesMax) && (
                <div className="filter-item">
                  <span>{`${t('RACES')} ${t('MAX')}: `}</span>
                  {cleanedFilters.racesMax}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('racesMax')}
                  />
                </div>
              )}
              {_.isNumber(cleanedFilters.placedMin) && (
                <div className="filter-item">
                  <span>{`${t('PODIUMS')} ${t('MIN')}: `}</span>
                  {cleanedFilters.placedMin}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('placedMin')}
                  />
                </div>
              )}
              {_.isNumber(cleanedFilters.placedMax) && (
                <div className="filter-item">
                  <span>{`${t('PODIUMS')} ${t('MAX')}: `}</span>
                  {cleanedFilters.placedMax}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('placedMax')}
                  />
                </div>
              )}
              {_.isNumber(cleanedFilters.placedPercentageMin) && (
                <div className="filter-item">
                  <span>{`${t('PODIUM_PERCENTAGE')} ${t('MIN')}: `}</span>
                  {`${cleanedFilters.placedPercentageMin} %`}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('placedPercentageMin')}
                  />
                </div>
              )}
              {_.isNumber(cleanedFilters.placedPercentageMax) && (
                <div className="filter-item">
                  <span>{`${t('PODIUM_PERCENTAGE')} ${t('MAX')}: `}</span>
                  {`${cleanedFilters.placedPercentageMax} %`}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('placedPercentageMax')}
                  />
                </div>
              )}
              {_.isNumber(cleanedFilters.firstPlacedPercentageMin) && (
                <div className="filter-item">
                  <span>{`${t('FIRST_WIN_PERCENTAGE')} ${t('MIN')}: `}</span>
                  {`${cleanedFilters.firstPlacedPercentageMin} %`}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('firstPlacedPercentageMin')}
                  />
                </div>
              )}
              {_.isNumber(cleanedFilters.firstPlacedPercentageMax) && (
                <div className="filter-item">
                  <span>{`${t('FIRST_WIN_PERCENTAGE')} ${t('MAX')}: `}</span>
                  {`${cleanedFilters.firstPlacedPercentageMax} %`}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('firstPlacedPercentageMax')}
                  />
                </div>
              )}
              {_.isNumber(cleanedFilters.earningsMin) && (
                <div className="filter-item">
                  <span>{`${t('WINNINGS')} ${t('MIN')}: `}</span>
                  {cleanedFilters.earningsMin}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('earningsMin')}
                  />
                </div>
              )}
              {_.isNumber(cleanedFilters.earningsMax) && (
                <div className="filter-item">
                  <span>{`${t('WINNINGS')} ${t('MAX')}: `}</span>
                  {cleanedFilters.earningsMax}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearFilter('earningsMax')}
                  />
                </div>
              )}
              {cleanedFilters.gender?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('GENDER')}: `}</span>
                  {value}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('gender', index)}
                  />
                </div>
              ))}
              {cleanedFilters.baseBody?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('BASE_BODY')}: `}</span>
                  {value}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('baseBody', index)}
                  />
                </div>
              ))}
              {cleanedFilters.eyesType?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('EYES')}: `}</span>
                  {value}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('eyesType', index)}
                  />
                </div>
              ))}
              {cleanedFilters.combColor?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('COMB')}: `}</span>
                  {value}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('combColor', index)}
                  />
                </div>
              ))}
              {cleanedFilters.wattleColor?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('WATTLE')}: `}</span>
                  {value}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('wattleColor', index)}
                  />
                </div>
              ))}
              {cleanedFilters.beakColor?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('BEAK')}: `}</span>
                  {value}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('beakColor', index)}
                  />
                </div>
              ))}
              {cleanedFilters.beakAccessory?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('BEAK_ACCESSORY')}: `}</span>
                  {value}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('beakAccessory', index)}
                  />
                </div>
              ))}
              {cleanedFilters.background?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('BACKGROUND')}: `}</span>
                  {value}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('background', index)}
                  />
                </div>
              ))}
              {cleanedFilters.stripes?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('STRIPES')}: `}</span>
                  {value ? 'Yes' : 'No'}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('stripes', index)}
                  />
                </div>
              ))}
              {cleanedFilters.legs?.map((value, index) => (
                <div className="filter-item" key={value}>
                  <span>{`${t('LEGS')}: `}</span>
                  {value}
                  <i
                    className="fa fa-times"
                    onClick={() => onClearArrayFilter('legs', index)}
                  />
                </div>
              ))}
              {hasFilter && <div onClick={onResetFilter} className="clear-all">{t('CLEAR_ALL')}</div>}
            </div>
            <div className="inner-search">
              <label htmlFor="">
                {t('SORT_BY')}
                :
              </label>
              <ReactSelect
                styles={{
                  placeholder: (styles) => ({
                    ...styles,
                    color: themeColors.placeholder,
                  }),
                  control: (styles) => ({
                    ...styles,
                    borderColor: '#1083FF',
                    borderWidth: 1,
                    minWidth: 190,
                    marginRight: 10,
                    height: 40,
                  }),
                  option: (styles, { isFocused }) => ({
                    ...styles,
                    color: themeColors.text,
                    backgroundColor: isFocused
                      ? themeColors.select
                      : themeColors.input,
                  }),
                  singleValue: (styles, { data }) => ({
                    ...styles,
                    color: themeColors.text,
                  }),
                  multiValueLabel: (styles, { data }) => ({
                    ...styles,
                    color: themeColors.textLight,
                  }),
                  dropdownIndicator: (styles) => ({
                    ...styles,
                    ':hover': {
                      color: themeColors.textLight,
                    },
                  }),
                }}
                value={sort}
                theme={(theme) => ({
                  ...theme,
                  colors: {
                    ...theme.colors,
                    neutral0: themeColors.input,
                  },
                })}
                options={chickenMarketSortList}
                onChange={(value) => setSort(value)}
              />
            </div>
          </div>
        </div>
        <div className="main-listing">
          <div className="listing-box">
            <div id="products" className={`products ${!showFilters ? 'large' : ''}`}>
              {marketItems.map((chicken) => (
                // <div key={chicken.id} className={`market-item ${displayType === 'list' ? 'list-group-item' : ''}`}>
                <div key={chicken.id} className="market-item">
                  <Link target={isMobile ? '_self' : '_blank'} to={`/chicken-profile/${chicken.id}/trades`}>
                    <div className="thumbnail">
                      <ChickenImg src={chicken.image} />
                      <div className="caption">
                        <h4 className="group inner list-group-item-heading text-center">
                          {getChickenName(chicken)}
                        </h4>
                        <div className="btn-thumbs">
                          <a className="btn btn-thumb">
                            {chicken.heritage}
                          </a>
                          <a className="btn btn-thumb">
                            {chicken.talent}
                          </a>
                          <a className="btn btn-thumb">
                            {`${chicken.perfection}%`}
                          </a>
                          <a className="btn btn-thumb">
                            {chicken.stock}
                          </a>
                        </div>
                      </div>
                      {(chicken.lastTradeActivity || chicken.lastActiveMarketItem) && (
                        <div className="price-wrap">
                          <div className="price last">
                            {chicken.lastTradeActivity?.price > 0 && (
                              <div className="last-price-wrap">
                                <img src={IMAGES_URL.WETH} alt="" />
                                <span>
                                  {' '}
                                  {chicken.lastTradeActivity?.price}
                                  <br />
                                  {t('LAST')}
                                </span>
                              </div>
                            )}
                            {chicken.highestTradeOffer?.price > 0 && (
                              <div className="last-price-wrap">
                                <img src={IMAGES_URL.WETH} alt="" />
                                <span>
                                  {' '}
                                  {chicken.highestTradeOffer?.price}
                                  <br />
                                  {t('OFFERED')}
                                </span>
                              </div>
                            )}
                          </div>
                          {chicken.lastActiveMarketItem?.price > 0 && (
                            <div className="btn btn-buy" onClick={(e) => onBuyChicken(chicken, e)}>
                              <p>{t('BUY_NOW')}</p>
                              <div className="price">
                                <img src={IMAGES_URL.WETH} alt="" />
                                <span>
                                  {' '}
                                  {chicken.lastActiveMarketItem?.price}
                                </span>
                              </div>
                            </div>
                          )}
                          <div className="price right">
                            {chicken.lastActiveMarketItem && chicken.lastActiveMarketItem?.tradeType !== MarketplaceTradeType.NoTrade && (
                              <img src={IMAGES_URL.TRADE.OFFERS_RECEIVES} alt="" className="offers-receives-icon" />
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </Link>
                </div>
              ))}
              {loadingElements.map((v) => (
                // <div key={v} className={`market-item ${displayType === 'list' ? 'list-group-item' : ''}`}>
                <div key={v} className="market-item">
                  <a>
                    <div className="thumbnail">
                      <img className="chicken-loading" src={chickenImage} alt="" />
                      <ContentLoader viewBox="0 0 229 370" gradientRatio={1.2} backgroundColor="#d6d6d6">
                        <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                        <rect x="45" y="240" rx="5" ry="5" width="139" height="25" />
                        <rect x="33" y="275" rx="13" ry="13" width="80" height="25" />
                        <rect x="123" y="275" rx="13" ry="13" width="80" height="25" />
                        <rect x="25" y="315" rx="13" ry="13" width="90" height="25" />
                        <rect x="125" y="315" rx="13" ry="13" width="85" height="25" />
                        <rect x="5" y="350" rx="9" ry="9" width="40" height="18" />
                        <rect x="185" y="350" rx="9" ry="9" width="40" height="18" />
                      </ContentLoader>
                    </div>
                  </a>
                </div>
              ))}
              {!isFetching && <div ref={lastElementRef} />}
            </div>
          </div>
          {!isFetching && marketItems.length === 0 && <p className="text text-center">{t('NO_RESULT')}</p>}
        </div>
      </div>

    </>
  );
}
