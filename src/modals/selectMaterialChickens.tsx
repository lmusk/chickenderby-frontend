import React, { useCallback, useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import * as _ from 'lodash';
import * as utils from 'src/utils/utils';
import { IMAGES_URL } from 'src/constant/images';
import { useDispatch, useSelector } from 'react-redux';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import { userWalletSelector } from 'src/store/userWallet/selector';
import { useTranslation } from 'react-i18next';
import { ChickenFilters } from 'src/components/chickenFilters';
import { ChickenImg } from 'src/components/chickenImg';
import { Select } from 'src/components/select';
import { coopsSelector } from 'src/store/coop/selector';
import { useDebounce } from 'src/uses';
import { getFusionChickensRequest } from 'src/store/fusion/reducer';
import { fusionChickensLoadingSelector, fusionChickensReachedSelector, fusionChickensSelector } from 'src/store/fusion/selector';
import { FusionChickenFilterModal } from './fusionChickenFilterModal';

const CHICKEN_FILTERS = 'FUSION_SELECT_CHICKEN_FILTERS';

export function SelectMaterialChicken({
  excludeChickenIds,
  onClose,
  onSelect,
}: {
  excludeChickenIds: string[]
  onClose: () => void
  onSelect: (chicken) => void
}) {
  const dispatch = useDispatch();
  const chickens = useSelector(fusionChickensSelector);
  const isReached = useSelector(fusionChickensReachedSelector);
  const isLoadingChickens = useSelector(fusionChickensLoadingSelector);
  const userWallet = useSelector(userWalletSelector);
  const coops = useSelector(coopsSelector);
  const { t } = useTranslation('translation', { keyPrefix: 'MODALS.SELECT_CHICKEN' });
  const savedFilters = localStorage.getItem(CHICKEN_FILTERS);

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [filter, setFilter] = useState<any>(savedFilters ? JSON.parse(savedFilters) : {});
  const [openFilter, setOpenFilter] = useState(false);
  const debouncedFilters = useDebounce(filter, 1000);

  const onSetFilter = (name: string, value) => {
    const clonedFilter = _.cloneDeep(filter);

    clonedFilter[name] = value;

    setFilter(clonedFilter);
  };

  const onFilter = (value: any, close?: boolean) => {
    setFilter({
      ...filter,
      ...value,
    });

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

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isLoadingChickens || isReached) return;
    onFetchChickens(page + 1);
  }, isLoadingChickens);

  const onFetchChickens = useCallback(
    (pageNumber: number) => {
      if (!userWallet?.id) {
        return;
      }

      setPage(pageNumber);
      dispatch(
        getFusionChickensRequest({
          page: pageNumber,
          limit,
          filter: JSON.stringify({
            userWalletId: userWallet.id,
            ...debouncedFilters,
          }),
        }),
      );
    },
    [dispatch, limit, userWallet, debouncedFilters],
  );

  useEffect(() => {
    onFetchChickens(1);
  }, [onFetchChickens]);

  useEffect(() => {
    localStorage.setItem(CHICKEN_FILTERS, JSON.stringify(debouncedFilters));
  }, [debouncedFilters]);

  return (
    <>
      <Modal
        size="lg"
        centered
        dialogClassName="select-chicken"
        show
        onHide={() => onClose()}
      >
        <Modal.Header>
          <Modal.Title className="ml-auto">
            Select Material Chicken
          </Modal.Title>
          <button type="button" className="close" onClick={() => onClose()}>
            <span aria-hidden="true">
              <img src={IMAGES_URL.CLOSEICON} alt="" />
            </span>
          </button>
        </Modal.Header>
        <Modal.Body>
          <div className="row">

            <div className="col-12 col-lg-5 order-3 order-lg-1 align-self-center mt-3 mt-lg-0">
              <div className="form-group has-feedback">
                <span className="fa fa-search form-control-feedback" />
                <input
                  type="text"
                  className="form-control customInput"
                  placeholder={t('CHICKEN_NAME')}
                  value={filter.name}
                  onChange={(e) => {
                    onSetFilter('name', e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="col-8 col-lg-4 order-1 order-lg-2 align-self-center">
              <Select
                value={filter.coopIds || []}
                options={coops.map((coop) => ({
                  label: `${coop.name} (${coop.count})`,
                  value: coop.id,
                }))}
                selectValue
                onChange={(value) => onSetFilter('coopIds', value)}
                placeholder={t('SELECT_COOPS')}
              />
            </div>
            <div className="col-4 col-lg-3 order-2 order-lg-3 text-right text-lg-center align-self-center">
              <a
                onClick={() => setOpenFilter(true)}
                className="btn btn-filters"
              >
                <span className="fa fa-sliders" />
                {' '}
                {t('FILTERS')}
              </a>
            </div>
          </div>
          <ChickenFilters filter={filter} clearFilter={clearFilter} />
          <div className="table-responsive">
            <table className="table order-table">
              <tbody>
                <tr>
                  <th>{t('IMAGE')}</th>
                  <th>{t('NAME')}</th>
                  <th>{t('HERITAGE')}</th>
                  <th>{t('PERFECTION')}</th>
                  <th>{t('RACES')}</th>
                  <th>{t('HISTORY')}</th>
                  <th>{t('TALENT')}</th>
                  <th />
                </tr>
                {chickens
                  .filter((chicken) => !excludeChickenIds.includes(chicken.id))
                  .map((chicken) => (
                    <tr key={chicken.id}>
                      <td>
                        <ChickenImg src={chicken.image} size={45} />
                      </td>
                      <td
                        // eslint-disable-next-line react/no-danger
                        dangerouslySetInnerHTML={{
                          __html: utils.breakText(chicken.name, 8),
                        }}
                      />
                      <td
                        // eslint-disable-next-line react/no-danger
                        dangerouslySetInnerHTML={{
                          __html: utils.breakText(chicken.heritage, 6),
                        }}
                      />
                      <td>
                        {chicken.perfection}
                        %
                      </td>
                      <td>
                        <div className="flex items-center">
                          {chicken.races}
                          {chicken.chickRaces < 7 && (
                            <img
                              className="chick-icon-small ml-2"
                              src={IMAGES_URL.ICONS.CHICK_ICON_1}
                              alt="CHICK"
                            />
                          )}
                        </div>
                      </td>
                      <td>
                        {chicken.firsts}
                        /
                        {chicken.seconds}
                        /
                        {chicken.thirds}
                      </td>
                      <td
                        // eslint-disable-next-line react/no-danger
                        dangerouslySetInnerHTML={{
                          __html: utils.breakText(chicken.talent, 8),
                        }}
                      />
                      <td>
                        <a
                          onClick={() => onSelect(chicken)}
                          className="btn btnEnter"
                        >
                          {t('SELECT')}
                        </a>
                      </td>
                    </tr>
                  ))}
                {isLoadingChickens && (
                  <>
                    <tr>
                      <td><div className="loading-column loading-pecking-order" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                    </tr>
                    <tr>
                      <td><div className="loading-column loading-pecking-order" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                    </tr>
                    <tr>
                      <td><div className="loading-column loading-pecking-order" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                      <td><div className="loading-column" /></td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
          <div ref={lastElementRef} />
        </Modal.Body>
      </Modal>
      <FusionChickenFilterModal
        open={openFilter}
        onClose={() => setOpenFilter(false)}
        onFilter={onFilter}
        filter={filter}
      />
    </>
  );
}
