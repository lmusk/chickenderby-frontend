import React, { useEffect, useState } from 'react';
import { Modal, Row, Col } from 'react-bootstrap';
import {
  heritages, talents, stocks, peckingOrders,
} from 'src/constant';
import { IMAGES_URL } from 'src/constant/images';
import * as _ from 'lodash';
import { Select } from 'src/components/select';
import { useTranslation } from 'react-i18next';

const DEFAULT_FILTER = {
  heritage: [],
  talent: [],
  perfectionMin: '',
  perfectionMax: '',
  stock: [],
};

export function FusionChickenFilterModal({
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
  // const { theme } = useThemeContext();
  const [filterData, setFilterData] = useState<any>(DEFAULT_FILTER);
  const { t } = useTranslation('translation', { keyPrefix: 'MODALS.FUSION_CHICKEN_FILTER_MODAL' });

  useEffect(() => {
    if (open) {
      setFilterData({
        ...DEFAULT_FILTER,
        ...filter,
      });
    }
  }, [filter, open]);

  const onChangeValue = (name: string, value: any) => {
    const temp = _.cloneDeep(filterData);
    temp[name] = value;

    setFilterData(temp);
  };

  const onReset = () => {
    setFilterData(DEFAULT_FILTER);
    onFilter(DEFAULT_FILTER, false);
  };

  const onSubmit = () => {
    onFilter(filterData, true);
  };

  return (
    <Modal
      dialogClassName="filter-popup chicken-filter-popup"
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
              <label>{t('HERITAGE')}</label>
              <Select
                value={filterData.heritage}
                options={heritages}
                selectValue
                onChange={(value) => onChangeValue('heritage', value)}
                placeholder={t('SELECT_HERITAGE')}
              />
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label>{t('TALENT')}</label>
              <Select
                options={talents}
                selectValue
                placeholder={t('SELECT_TALENT')}
                value={filterData.talent}
                onChange={(value) => onChangeValue('talent', value)}
              />
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label htmlFor="">
                {t('PERFECTION')}
                (
                <span className="text-dark">{t('MIN')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                className="form-control filter-perfection-min"
                placeholder={t('INPUT_PERFECTION_MIN')}
                value={filterData.perfectionMin}
                onChange={(e) => onChangeValue('perfectionMin', e.target.value)}
              />
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label htmlFor="">
                {t('PERFECTION')}
                (
                <span className="text-dark">{t('MAX')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                className="form-control filter-perfection-max"
                placeholder={t('INPUT_PERFECTION_MAX')}
                value={filterData.perfectionMax}
                onChange={(e) => onChangeValue('perfectionMax', e.target.value)}
              />
            </div>
          </Col>
          <Col md="6">
            <div className="form-group">
              <label>{t('STOCK')}</label>
              <Select
                value={filterData.stock}
                options={stocks}
                selectValue
                onChange={(value) => onChangeValue('stock', value)}
                placeholder={t('SELECT_STOCK')}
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
