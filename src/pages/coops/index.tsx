import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import { Helmet } from 'react-helmet';
import { useDispatch, useSelector } from 'react-redux';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import Popup from 'reactjs-popup';
import ReactSelect from 'react-select';
import ContentLoader from 'react-content-loader';

import {
  coopChickensLoadingSelector,
  coopChickensReachedSelector,
  coopChickensSelector,
  coopsLoadingSelector,
  coopsSelector,
} from 'src/store/coop/selector';
import {
  changeCoopNameRequest, getCoopChickensRequest, getCoopsRequest, moveChickenToCoop,
} from 'src/store/coop/reducer';
import { useThemeContext } from 'src/contexts/theme';
import { ChangeCoopName } from 'src/modals/changeCoopName';
import { CoopFilterModal } from 'src/modals/coopFilterModal';
import { ChickenFilters } from 'src/components/chickenFilters';
import { Loading } from 'src/components/loading';
import { isLoggedInSelector, userWalletSelector } from 'src/store/userWallet/selector';
import { useTranslation } from 'react-i18next';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import chickenImage from 'src/assets/images/chicken.svg';
import { CoopBox } from './CoopBox';
import { Chicken } from './Chicken';

export function Coops() {
  const dispatch = useDispatch();
  const loading = useSelector(coopsLoadingSelector);
  const coops = useSelector(coopsSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const userWallet = useSelector(userWalletSelector);
  const chickens = useSelector(coopChickensSelector);
  const isReached = useSelector(coopChickensReachedSelector);
  const isLoadingChickens = useSelector(coopChickensLoadingSelector);

  const { themeColors } = useThemeContext();
  const [coopId, setCoopId] = useState<number>(null);
  const [filter, setFilter] = useState<any>({});
  const [openFilter, setOpenFilter] = useState(false);
  const [showChangeName, setShowChangeName] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(12);

  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.MY_COOP.INDEX' });

  const selectedCoop = coops.find((c) => c.id === coopId);

  const coopList = useMemo(() => coops.map((coop) => ({
    label: `${coop.name} (${coop.count})`,
    value: coop.id,
  })), [coops]);

  const coopItem = useMemo(() => {
    const coop = coops.find((c) => c.id === coopId);

    if (!coop) {
      return null;
    }

    return {
      label: `${coop.name} (${coop.count})`,
      value: coop.id,
    };
  }, [coops, coopId]);

  const onMoveTo = (chicken: any, fromId: number, to?: any) => {
    dispatch(moveChickenToCoop({ chicken, fromId, to }));
  };

  const onOpenChicken = (chicken: any) => {
    window.open(
      `${document.location.origin}/chicken-profile/${chicken.id}`,
      '__blank',
    );
  };

  const onFilter = (value, close?: boolean) => {
    setFilter(value);

    if (close) {
      setOpenFilter(false);
    }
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

  const onChangeCoopName = (name: string) => {
    setShowChangeName(false);

    if (!coopId) {
      return;
    }

    dispatch(changeCoopNameRequest({
      coopId,
      name,
    }));
  };

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isLoadingChickens || isReached) return;
    onFetchChickens(page + 1);
  }, isLoadingChickens);

  const onFetchChickens = useCallback(
    (pageNumber: number) => {
      if (!userWallet?.id || !coops.length) {
        return;
      }

      setPage(pageNumber);
      dispatch(
        getCoopChickensRequest({
          page: pageNumber,
          limit,
          filter: JSON.stringify({
            userWalletId: userWallet.id,
            coopId: coopId || null,
            ...filter,
          }),
        }),
      );
    },
    [dispatch, limit, userWallet, coops, coopId, filter],
  );

  useEffect(() => {
    onFetchChickens(1);
  }, [onFetchChickens]);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(getCoopsRequest({}));
    }
  }, [isLoggedIn, dispatch]);

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{t('TITLE')}</title>
      </Helmet>
      <div className="my-coops">
        <div className="container">
          <DndProvider backend={HTML5Backend}>
            <div className="coop-boxes">
              {coops.map((coop) => (
                <CoopBox
                  coop={coop}
                  selected={coop.id === coopId}
                  onClick={() => setCoopId(coop.id)}
                  name={coop.name}
                  count={coop.count}
                />
              ))}
            </div>
            {selectedCoop && (
              <>
                <div className="row mt-3">
                  <div className="col-12 filter-btn-wrap">
                    <ReactSelect
                      className="coop-dropdown"
                      styles={{
                        container: (styles) => ({
                          ...styles,
                          flex: 1,
                        }),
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
                      theme={(theme) => ({
                        ...theme,
                        colors: {
                          ...theme.colors,
                          neutral0: themeColors.input,
                        },
                      })}
                      options={coopList}
                      value={coopItem}
                      onChange={(value) => setCoopId(value.value)}
                    />
                    <button
                      type="button"
                      className="btn btn-filters"
                      onClick={() => setOpenFilter(true)}
                    >
                      <span className="fa fa-sliders" />
                      {' '}
                      {t('FILTERS')}
                    </button>
                  </div>
                </div>
                <ChickenFilters filter={filter} clearFilter={clearFilter} />
                <div className="chicken-boxes tooltip-boundary">
                  <p className="coop-title">
                    {selectedCoop.name}
                    {' '}
                    (
                    {selectedCoop.count}
                    )
                    {selectedCoop.id !== null && <span className="fa fa-edit edit-name ml-2" onClick={() => setShowChangeName(true)} />}
                  </p>
                  <div className="row">
                    {chickens.map((chicken, index) => (
                      <div
                        className="col-6 col-sm-4 col-md-2"
                        key={chicken.id}
                      >
                        <Popup
                          trigger={(
                            <div>
                              <Chicken
                                chicken={{ ...chicken, coopId: selectedCoop?.id }}
                              />
                            </div>
                          )}
                          position={['bottom center', 'top center']}
                          keepTooltipInside=".tooltip-boundary"
                          nested
                          on="click"
                        >
                          <div className="chicken-info">
                            <div className="info">{chicken.heritage}</div>
                            <div className="info">
                              {chicken.perfection}
                              {' '}
                              %
                            </div>
                            <div className="info">{chicken.talent}</div>
                            <div className="info">
                              {chicken.peckingOrder}
                            </div>
                          </div>
                          <div className="menu">
                            <div
                              className="menu-item"
                              onClick={() => onOpenChicken(chicken)}
                            >
                              {t('SEE_MORE')}
                            </div>
                            <Popup
                              trigger={<div className="menu-item">{t('MOVE')}</div>}
                              position={index % 2 === 1 ? 'left bottom' : 'right bottom'}
                              on="click"
                              mouseLeaveDelay={300}
                              mouseEnterDelay={0}
                              contentStyle={{ padding: '0px', border: 'none' }}
                              arrow={false}
                            >
                              <div className="menu">
                                {coops.map((coop) => {
                                  if (selectedCoop?.id === coop.id) {
                                    return <></>;
                                  }

                                  return (
                                    <div
                                      key={coop.id}
                                      className="menu-item"
                                      onClick={() => onMoveTo(chicken, coopId, coop)}
                                    >
                                      {coop.name}
                                      {' '}
                                      (
                                      {coop.count}
                                      )
                                    </div>
                                  );
                                })}
                              </div>
                            </Popup>
                          </div>
                        </Popup>
                      </div>
                    ))}
                    {isLoadingChickens && (
                      <>
                        <div
                          className="col-6 col-sm-4 col-md-2"
                        >
                          <div className="coop-chicken-placeholder">
                            <img className="chicken-loading" src={chickenImage} alt="" />
                            <ContentLoader viewBox="0 0 229 290" gradientRatio={1.2} backgroundColor="#d6d6d6">
                              <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                              <rect x="45" y="239" rx="5" ry="5" width="139" height="29" />
                            </ContentLoader>
                          </div>
                        </div>
                        <div
                          className="col-6 col-sm-4 col-md-2"
                        >
                          <div className="coop-chicken-placeholder">
                            <img className="chicken-loading" src={chickenImage} alt="" />
                            <ContentLoader viewBox="0 0 229 290" gradientRatio={1.2} backgroundColor="#d6d6d6">
                              <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                              <rect x="45" y="239" rx="5" ry="5" width="139" height="29" />
                            </ContentLoader>
                          </div>
                        </div>
                        <div
                          className="col-6 col-sm-4 col-md-2"
                        >
                          <div className="coop-chicken-placeholder">
                            <img className="chicken-loading" src={chickenImage} alt="" />
                            <ContentLoader viewBox="0 0 229 290" gradientRatio={1.2} backgroundColor="#d6d6d6">
                              <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                              <rect x="45" y="239" rx="5" ry="5" width="139" height="29" />
                            </ContentLoader>
                          </div>
                        </div>
                        <div
                          className="col-6 col-sm-4 col-md-2"
                        >
                          <div className="coop-chicken-placeholder">
                            <img className="chicken-loading" src={chickenImage} alt="" />
                            <ContentLoader viewBox="0 0 229 290" gradientRatio={1.2} backgroundColor="#d6d6d6">
                              <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                              <rect x="45" y="239" rx="5" ry="5" width="139" height="29" />
                            </ContentLoader>
                          </div>
                        </div>
                        <div
                          className="col-6 col-sm-4 col-md-2"
                        >
                          <div className="coop-chicken-placeholder">
                            <img className="chicken-loading" src={chickenImage} alt="" />
                            <ContentLoader viewBox="0 0 229 290" gradientRatio={1.2} backgroundColor="#d6d6d6">
                              <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                              <rect x="45" y="239" rx="5" ry="5" width="139" height="29" />
                            </ContentLoader>
                          </div>
                        </div>
                        <div
                          className="col-6 col-sm-4 col-md-2"
                        >
                          <div className="coop-chicken-placeholder">
                            <img className="chicken-loading" src={chickenImage} alt="" />
                            <ContentLoader viewBox="0 0 229 290" gradientRatio={1.2} backgroundColor="#d6d6d6">
                              <rect x="0" y="0" rx="5" ry="5" width="229" height="229" />
                              <rect x="45" y="239" rx="5" ry="5" width="139" height="29" />
                            </ContentLoader>
                          </div>
                        </div>
                      </>
                    )}
                    {!isLoadingChickens && chickens.length === 0 && <p className="col-12">{t('NO_CHICKENS_IN_THIS_COOP')}</p>}
                    <div ref={lastElementRef} />
                  </div>
                </div>
              </>
            )}
          </DndProvider>
        </div>
      </div>
      <CoopFilterModal
        open={openFilter}
        onClose={() => setOpenFilter(false)}
        onFilter={onFilter}
        filter={filter}
      />
      {selectedCoop && (
        <ChangeCoopName
          coop={selectedCoop}
          show={showChangeName}
          onClose={() => setShowChangeName(false)}
          onSubmit={onChangeCoopName}
        />
      )}
      {loading && (
        <div className="loading-main">
          <Loading size={200} />
        </div>
      )}
    </>
  );
}
