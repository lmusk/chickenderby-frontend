import React, { useEffect, useState } from 'react';
import { Modal, Row, Col } from 'react-bootstrap';
import {
  accessories,
  backgrounds,
  beaks,
  colors,
  combs,
  wattles,
  eyes,
  genders,
  heritages,
  peckingOrders,
  stocks,
  stripes,
  talents,
  legs,
  terrains,
  distancePreferences,
  talentPreferences,
} from 'src/constant';
import { IMAGES_URL } from 'src/constant/images';
import * as _ from 'lodash';
import { Select } from 'src/components/select';
import { useTranslation } from 'react-i18next';

export function CoopFilterModal({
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
    name: '',
    peckingOrder: [],
    heritage: [],
    talent: [],
    stock: [],
    gender: [],
    baseBody: [],
    combColor: [],
    wattleColor: [],
    beakColor: [],
    beakAccessory: [],
    eyesType: [],
    background: [],
    stripes: [],
    legs: [],
    listed: [],
    terrainPreference: [],
    distancePreference: [],
    talentPreference: [],
    perfectionMin: '',
    perfectionMax: '',
    racesMin: '',
    racesMax: '',
    placedMin: '',
    placedMax: '',
    earningsMin: '',
    earningsMax: '',
  });

  const { t } = useTranslation('translation', { keyPrefix: 'MODALS.COOP_FILTER_MODAL' });

  useEffect(() => {
    if (open) {
      setFilterData({
        name: filter.name || '',
        peckingOrder: filter.peckingOrder || [],
        heritage: filter.heritage || [],
        talent: filter.talent || [],
        stock: filter.stock || [],
        terrainPreference: filter.terrainPreference || [],
        distancePreference: filter.distancePreference || [],
        talentPreference: filter.talentPreference || [],
        gender: filter.gender || [],
        baseBody: filter.baseBody || [],
        combColor: filter.combColor || [],
        wattleColor: filter.wattleColor || [],
        beakColor: filter.beakColor || [],
        beakAccessory: filter.beakAccessory || [],
        eyesType: filter.eyesType || [],
        background: filter.background || [],
        stripes: filter.stripes || [],
        legs: filter.legs || [],
        listed: filter.listed || [],
        perfectionMin: filter.perfectionMin || '',
        perfectionMax: filter.perfectionMax || '',
        racesMin: filter.racesMin || '',
        racesMax: filter.racesMax || '',
        placedMin: filter.placedMin || '',
        placedMax: filter.placedMax || '',
        earningsMin: filter.earningsMin || '',
        earningsMax: filter.earningsMax || '',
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
      peckingOrder: [],
      heritage: [],
      talent: [],
      terrainPreference: [],
      distancePreference: [],
      talentPreference: [],
      stock: [],
      gender: [],
      baseBody: [],
      combColor: [],
      wattleColor: [],
      beakColor: [],
      beakAccessory: [],
      eyesType: [],
      background: [],
      stripes: [],
      legs: [],
      listed: [],
      perfectionMin: '',
      perfectionMax: '',
      racesMin: '',
      racesMax: '',
      placedMin: '',
      placedMax: '',
      earningsMin: '',
      earningsMax: '',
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
      size="lg"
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
        <h4 className="fbold">{t('STATS')}</h4>
        <Row>
          <Col md="3" sm="6">
            <div className="form-group">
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
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('HERITAGE')}</label>
              <Select
                value={filterData.heritage || []}
                options={heritages}
                selectValue
                onChange={(value) => onChangeValue('heritage', value)}
                placeholder={t('HERITAGE')}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('TALENT')}</label>
              <Select
                options={talents}
                selectValue
                placeholder={t('TALENT')}
                value={filterData.talent}
                onChange={(value) => onChangeValue('talent', value)}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('STOCK')}</label>
              <Select
                options={stocks}
                selectValue
                placeholder={t('STOCK')}
                value={filterData.stock}
                onChange={(value) => onChangeValue('stock', value)}
              />
            </div>
          </Col>
        </Row>
        <Row>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>Terrain Preference</label>
              <Select
                options={terrains}
                selectValue
                placeholder="Terrain"
                value={filterData.terrainPreference}
                onChange={(value) => onChangeValue('terrainPreference', value)}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>Distance Preference</label>
              <Select
                options={distancePreferences}
                selectValue
                placeholder="Distance"
                value={filterData.distancePreference}
                onChange={(value) => onChangeValue('distancePreference', value)}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>Talent Preference</label>
              <Select
                options={talentPreferences}
                selectValue
                placeholder="Talent"
                value={filterData.talentPreference}
                onChange={(value) => onChangeValue('talentPreference', value)}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('LISTED')}</label>
              <Select
                value={filterData.listed}
                options={stripes}
                selectValue
                onChange={(value) => onChangeValue('listed', value)}
                placeholder={t('LISTED')}
              />
            </div>
          </Col>
        </Row>
        <Row>
          <Col md="3" sm="6">
            <div className="form-group">
              <label htmlFor="">
                {t('PERFECTION')}
                {' '}
                (
                <span className="text-dark">{t('MIN')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                className="form-control filter-perfection-min"
                placeholder={t('PERFECTION_MIN')}
                value={filterData.perfectionMin}
                onChange={(e) => onChangeValue('perfectionMin', e.target.value)}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label htmlFor="">
                {t('PERFECTION')}
                {' '}
                (
                <span className="text-dark">{t('MAX')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                className="form-control filter-perfection-max"
                placeholder={t('PERFECTION_MAX')}
                value={filterData.perfectionMax}
                onChange={(e) => onChangeValue('perfectionMax', e.target.value)}
              />
            </div>
          </Col>
        </Row>
        <h4 className="fbold">{t('RACE_HISTORY')}</h4>
        <Row>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('PECKING_ORDER')}</label>
              <Select
                value={filterData.peckingOrder}
                options={peckingOrders}
                selectValue
                onChange={(value) => onChangeValue('peckingOrder', value)}
                placeholder={t('PECKING_ORDER')}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label htmlFor="">
                {t('RACES')}
                {' '}
                (
                <span className="text-dark">{t('MIN')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                placeholder={t('RACES_MIN')}
                className="form-control filter-races-min"
                value={filterData.racesMin}
                onChange={(e) => onChangeValue('racesMin', e.target.value)}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label htmlFor="">
                {t('RACES')}
                {' '}
                (
                <span className="text-dark">{t('MAX')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                placeholder={t('RACES_MAX')}
                className="form-control filter-races-max"
                value={filterData.racesMax}
                onChange={(e) => onChangeValue('racesMax', e.target.value)}
              />
            </div>
          </Col>
        </Row>
        <Row>
          <Col md="3" sm="6">
            <div className="form-group">
              <label htmlFor="">
                {t('PLACED')}
                {' '}
                (
                <span className="text-dark">{t('MIN')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                placeholder={t('PLACED_MIN')}
                className="form-control filter-placed-min"
                value={filterData.placedMin}
                onChange={(e) => onChangeValue('placedMin', e.target.value)}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label htmlFor="">
                {t('PLACED')}
                {' '}
                (
                <span className="text-dark">{t('MAX')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                placeholder={t('PLACED_MAX')}
                className="form-control filter-placed-max"
                value={filterData.placedMax}
                onChange={(e) => onChangeValue('placedMax', e.target.value)}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label htmlFor="">
                {t('WINNINGS')}
                {' '}
                (
                <span className="text-dark">{t('MIN')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                placeholder={t('WINNINGS_MIN')}
                className="form-control filter-winnings-min"
                value={filterData.earningsMin}
                onChange={(e) => onChangeValue('earningsMin', e.target.value)}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label htmlFor="">
                {t('WINNINGS')}
                {' '}
                (
                <span className="text-dark">{t('MAX')}</span>
                )
              </label>
              <input
                type="number"
                min={0}
                placeholder={t('WINNINGS_MAX')}
                className="form-control filter-winnings-max"
                value={filterData.earningsMax}
                onChange={(e) => onChangeValue('earningsMax', e.target.value)}
              />
            </div>
          </Col>
        </Row>
        <h4 className="fbold">{t('TRAITS')}</h4>
        <Row>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('GENDER')}</label>
              <Select
                value={filterData.gender}
                options={genders}
                selectValue
                onChange={(value) => onChangeValue('gender', value)}
                placeholder={t('GENDER')}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('COLOR')}</label>
              <Select
                value={filterData.baseBody}
                options={colors}
                selectValue
                onChange={(value) => onChangeValue('baseBody', value)}
                placeholder={t('COLOR')}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('COMB')}</label>
              <Select
                value={filterData.combColor}
                options={combs}
                selectValue
                onChange={(value) => onChangeValue('combColor', value)}
                placeholder={t('COMB')}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('WATTLE')}</label>
              <Select
                value={filterData.wattleColor}
                options={wattles}
                selectValue
                onChange={(value) => onChangeValue('wattleColor', value)}
                placeholder={t('WATTLE')}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('BEAK')}</label>
              <Select
                value={filterData.beakColor}
                options={beaks}
                selectValue
                onChange={(value) => onChangeValue('beakColor', value)}
                placeholder={t('BEAK')}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('ACCESSORY')}</label>
              <Select
                value={filterData.beakAccessory}
                options={accessories}
                selectValue
                onChange={(value) => onChangeValue('beakAccessory', value)}
                placeholder={t('ACCESSORY')}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('EYES')}</label>
              <Select
                value={filterData.eyesType}
                options={eyes}
                selectValue
                onChange={(value) => onChangeValue('eyesType', value)}
                placeholder={t('EYES')}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('BACKGROUND')}</label>
              <Select
                value={filterData.background}
                options={backgrounds}
                selectValue
                onChange={(value) => onChangeValue('background', value)}
                placeholder={t('BACKGROUND')}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('STRIPES')}</label>
              <Select
                value={filterData.stripes}
                options={stripes}
                selectValue
                onChange={(value) => onChangeValue('stripes', value)}
                placeholder={t('STRIPES')}
              />
            </div>
          </Col>
          <Col md="3" sm="6">
            <div className="form-group">
              <label>{t('LEGS')}</label>
              <Select
                value={filterData.legs}
                options={legs}
                selectValue
                onChange={(value) => onChangeValue('legs', value)}
                placeholder={t('LEGS')}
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
