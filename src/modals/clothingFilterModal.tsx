import React, { useEffect, useMemo, useState } from 'react';
import { Modal, Row, Col } from 'react-bootstrap';
import { wearableTypeList } from 'src/constant';
import { IMAGES_URL } from 'src/constant/images';
import * as _ from 'lodash';
import { Select } from 'src/components/select';
import { useTranslation } from 'react-i18next';

export function ClothingFilterModal({
  filter,
  open,
  clothingSets,
  onClose,
  onFilter,
}: {
  filter: any;
  open: boolean;
  clothingSets: string[]
  onClose: () => void;
  onFilter: (value: any, close?: boolean) => void;
}) {
  const [filterData, setFilterData] = useState<any>({
    name: '',
    type: [],
    clothingSet: [],
    ownerSupplyMin: '',
    ownerSupplyMax: '',
    maxSupplyMin: '',
    maxSupplyMax: '',
  });

  const clothingSetList = useMemo(() => clothingSets.map((name) => ({
    label: name,
    value: name,
  })), [clothingSets]);

  const { t } = useTranslation('translation', { keyPrefix: 'MODALS.CLOTHING_FILTER_MODAL' });

  useEffect(() => {
    if (open) {
      setFilterData({
        name: filter.name || '',
        type: filter.type || [],
        clothingSet: filter.clothingSet || [],
        ownerSupplyMin: filter.ownerSupplyMin || '',
        ownerSupplyMax: filter.ownerSupplyMax || '',
        maxSupplyMin: filter.maxSupplyMin || '',
        maxSupplyMax: filter.maxSupplyMax || '',
      });
    }
  }, [filter, open]);

  const onChangeValue = (name: string, value: any) => {
    const temp = _.cloneDeep(filterData);
    temp[name] = value;

    setFilterData(temp);
  };

  const onReset = () => {
    const filters = {
      name: '',
      type: [],
      clothingSet: [],
      ownerSupplyMin: '',
      ownerSupplyMax: '',
      maxSupplyMin: '',
      maxSupplyMax: '',
    };

    setFilterData(filters);

    onFilter(filters, false);
  };

  const onSubmit = () => {
    onFilter(filterData, true);
  };

  return (
    <Modal
      dialogClassName="my-chickens-filter"
      centered
      show={open}
      backdrop="static"
    >
      <Modal.Header>
        <h3 className="modal-title">Filter</h3>
        <button type="button" className="close" onClick={onClose}>
          {' '}
          <img src={IMAGES_URL.CLOSEICON} alt="" />
          {' '}
        </button>
      </Modal.Header>
      <Modal.Body>
        <Row>
          <Col sm="12">
            <div className="form-group mt-3">
              <label htmlFor="">{t('NAME')}</label>
              <input
                type="text"
                className="form-control filter-name"
                placeholder={t('NAME')}
                value={filterData.name}
                onChange={(e) => onChangeValue('name', e.target.value)}
              />
            </div>
          </Col>
          <Col sm="6">
            <div className="form-group">
              <label>{t('TYPE')}</label>
              <Select
                options={wearableTypeList}
                placeholder={t('TYPE')}
                value={filterData?.type?.map((item) => ({ label: item, value: item }))}
                onChange={(option) => onChangeValue('type', option.map((item) => item.value))}
              />
            </div>
          </Col>
          <Col sm="6">
            <div className="form-group">
              <label>{t('SET')}</label>
              <Select
                options={clothingSetList}
                placeholder={t('SET')}
                value={filterData?.clothingSet?.map((item) => ({ label: item, value: item }))}
                onChange={(option) => onChangeValue('clothingSet', option.map((item) => item.value))}
              />
            </div>
          </Col>
          <Col sm="6">
            <div className="form-group">
              <label htmlFor="">
                {t('OWN')}
                {' '}
                (
                <span className="text-dark">{t('MIN')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                step={1}
                className="form-control"
                placeholder={`${t('OWN')} ${t('MIN')}`}
                value={filterData.ownerSupplyMin}
                onChange={(e) => onChangeValue('ownerSupplyMin', e.target.value)}
              />
            </div>
          </Col>
          <Col sm="6">
            <div className="form-group">
              <label htmlFor="">
                {t('OWN')}
                {' '}
                (
                <span className="text-dark">{t('MAX')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                step={1}
                className="form-control"
                placeholder={`${t('OWN')} ${t('MAX')}`}
                value={filterData.ownerSupplyMax}
                onChange={(e) => onChangeValue('ownerSupplyMax', e.target.value)}
              />
            </div>
          </Col>
          <Col sm="6">
            <div className="form-group">
              <label htmlFor="">
                {t('QTY')}
                {' '}
                (
                <span className="text-dark">{t('MIN')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                step={1}
                className="form-control"
                placeholder={`${t('QTY')} ${t('MIN')}`}
                value={filterData.maxSupplyMin}
                onChange={(e) => onChangeValue('maxSupplyMin', e.target.value)}
              />
            </div>
          </Col>
          <Col sm="6">
            <div className="form-group">
              <label htmlFor="">
                {t('QTY')}
                {' '}
                (
                <span className="text-dark">{t('MAX')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                step={1}
                className="form-control"
                placeholder={`${t('QTY')} ${t('MAX')}`}
                value={filterData.maxSupplyMax}
                onChange={(e) => onChangeValue('maxSupplyMax', e.target.value)}
              />
            </div>
          </Col>
        </Row>
      </Modal.Body>
      <Modal.Footer>
        <button
          type="button"
          className="btn btn-filter-modal"
          onClick={onSubmit}
        >
          {t('FILTER')}
        </button>
        <button type="button" className="btn btn-reset" onClick={onReset}>
          {t('RESET')}
        </button>
      </Modal.Footer>
    </Modal>
  );
}
