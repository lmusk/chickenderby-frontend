import React, { useEffect, useState } from 'react';
import { Modal, Row, Col } from 'react-bootstrap';
import {
  distances, racePeckingOrders, terrains,
} from 'src/constant';
import { IMAGES_URL } from 'src/constant/images';
import * as _ from 'lodash';
import { Select } from 'src/components/select';
import { useTranslation } from 'react-i18next';

export function FilterModal({
  filter,
  open,
  onClose,
  onFilter,
}: {
  filter: any;
  open: boolean;
  onClose: () => void;
  onFilter: (value: any, close?: boolean) => void;
}) {
  const [filterData, setFilterData] = useState<any>({
    po: [],
    distance: [],
    terrain: [],
    fee_min: '',
    fee_max: '',
    prize_min: '',
    prize_max: '',
  });
  const { t } = useTranslation('translation', { keyPrefix: 'MODALS.FILTER_MODAL' });

  useEffect(() => {
    if (open) {
      setFilterData({
        po: filter.po || [],
        distance: filter.distance || [],
        terrain: filter.terrain || [],
        fee_min: filter.fee_min || '',
        fee_max: filter.fee_max || '',
        prize_min: filter.prize_min || '',
        prize_max: filter.prize_max || '',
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
      po: [],
      distance: [],
      terrain: [],
      fee_min: '',
      fee_max: '',
      prize_min: '',
      prize_max: '',
    };

    setFilterData(filters);

    onFilter(filters, false);
  };

  const onSubmit = () => {
    onFilter(filterData, true);
  };

  return (
    <Modal
      dialogClassName="filter-popup"
      centered
      show={open}
      backdrop="static"
    >
      <Modal.Header>
        <h3 className="modal-title">{t('FILTER')}</h3>
        <button type="button" className="close" onClick={onClose}>
          {' '}
          <img src={IMAGES_URL.CLOSEICON} alt="" />
          {' '}
        </button>
      </Modal.Header>
      <Modal.Body>
        <Row>
          <Col md="6">
            <div className="form-group">
              <label>{t('PECKING_ORDER')}</label>
              <Select
                value={filterData.po}
                options={racePeckingOrders}
                onChange={(value) => onChangeValue('po', value)}
                placeholder={t('SELECT_PECKING_ORDER')}
              />
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label>{t('DISTANCE')}</label>
              <Select
                options={distances}
                placeholder={t('SELECT_DISTANCE')}
                value={filterData.distance}
                onChange={(value) => onChangeValue('distance', value)}
              />
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label htmlFor="">
                {t('ENTRY_FEE')}
                (
                <span className="text-dark">{t('MIN')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                className="form-control filter-fee-min"
                placeholder={t('INPUT_ENTRY_FEE_MIN')}
                value={filterData.fee_min}
                onChange={(e) => onChangeValue('fee_min', e.target.value)}
              />
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label htmlFor="">
                {t('ENTRY_FEE')}
                (
                <span className="text-dark">{t('MAX')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                placeholder={t('INPUT_ENTRY_FEE_MAX')}
                className="form-control filter-fee-max"
                value={filterData.fee_max}
                onChange={(e) => onChangeValue('fee_max', e.target.value)}
              />
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label htmlFor="">
                {t('PRIZE_POOL')}
                (
                <span className="text-dark">{t('MIN')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                placeholder={t('INPUT_PRIZE_POOL_MIN')}
                className="form-control filter-prize-min"
                value={filterData.prize_min}
                onChange={(e) => onChangeValue('prize_min', e.target.value)}
              />
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label htmlFor="">
                {t('PRIZE_POOL')}
                (
                <span className="text-dark">{t('MAX')}</span>
                )
              </label>
              <input
                className="form-control filter-prize-max"
                type="number"
                min={0}
                placeholder={t('INPUT_PRIZE_POOL_MAX')}
                value={filterData.prize_max}
                onChange={(e) => onChangeValue('prize_max', e.target.value)}
              />
            </div>
          </Col>
          <Col xs="12">
            <div className="form-group">
              <label>{t('TERRAIN_TYPE')}</label>
              <Select
                options={terrains}
                value={filterData.terrain}
                placeholder={t('SELECT_TERRAINS')}
                onChange={(value) => onChangeValue('terrain', value)}
              />
            </div>
          </Col>
        </Row>
        <div className="footer-btn">
          <button type="button" className="btn btn-reset" onClick={onReset}>
            {t('RESET')}
          </button>
          <button
            type="button"
            className="btn btn-filter-modal"
            onClick={onSubmit}
          >
            {t('FILTER')}
          </button>
        </div>
      </Modal.Body>
    </Modal>
  );
}
