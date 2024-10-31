import React, { useState } from 'react';
import Collapsible from 'react-collapsible';
import Slider from 'rc-slider';
import * as _ from 'lodash';
import { useTranslation } from 'react-i18next';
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
  legs,
  talents,
} from 'src/constant';

export function TradePreferences() {
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.MARKETPLACE' });

  const [showFilters, setShowFilters] = useState(true);
  const [filters, setFilters] = useState<any>({
    perfection: [90, 100],
    peckingOrders: [],
    heritages: [],
    stocks: [],
    races: [0, 999],
    placed: [0, 999],
    placePercentage: [0, 100],
    winnings: [0, 100000],
  });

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
    } else {
      property = value;
    }

    setFilters({
      ...filters,
      [key]: property,
    });
  };

  return (
    <div className="market-section">
      <div
        className={`filter-bar ${showFilters ? 'show' : ''}`}
        onClick={() => setShowFilters(false)}
      >
        <div
          className="filter-bar-overflow"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="filter-reset">
            <a className="filter-text">
              {t('RESET')}
            </a>
            <a className="reset-text">
              {t('SAVE')}
            </a>
          </div>
          <div className="panel-group">
            <Collapsible
              trigger={t('KEY_TRAITS')}
              triggerTagName="div"
              contentInnerClassName="pt-2"
            >
              <Collapsible
                trigger={t('HERITAGE')}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {heritages.map((item) => (
                  <div className="checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.heritages.includes(item.value)}
                        onClick={() => onChangeFilter('heritages', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('PERFECTION')}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                <Slider
                  onChange={(value: number[]) => onChangeFilter('perfection', value, 'range')}
                  value={filters.perfection}
                  range
                  min={90}
                  max={100}
                  allowCross={false}
                />
                <div className="row mt-2">
                  <div className="col-6">
                    <input
                      type="number"
                      id=""
                      value={filters.perfection[0]}
                      min={90}
                      max={filters.perfection[1]}
                      onChange={(e) => onChangeFilter(
                        'perfection',
                        [
                          e.target.value ? Number(e.target.value) : 0,
                          filters.perfection[1],
                        ],
                        'range',
                      )}
                      className="form-control amount_min100"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="text"
                      id=""
                      value={filters.perfection[1]}
                      min={filters.perfection[0]}
                      max={100}
                      onChange={(e) => onChangeFilter(
                        'perfection',
                        [
                          filters.perfection[0],
                          e.target.value ? Number(e.target.value) : 0,
                        ],
                        'range',
                      )}
                      className="form-control amount_max100"
                    />
                  </div>
                </div>
              </Collapsible>
              <Collapsible
                trigger={t('STOCK')}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {stocks.map((item) => (
                  <div className="checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.stocks?.includes(item.value)}
                        onClick={() => onChangeFilter('stocks', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('TALENT')}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {talents.map((item) => (
                  <div className="checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.talents?.includes(item.value)}
                        onClick={() => onChangeFilter('talents', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
            </Collapsible>
            <Collapsible
              trigger={t('RACE_PERFORMANCE')}
              triggerTagName="div"
              contentInnerClassName="pt-2"
            >
              <Collapsible
                trigger={t('PECKING_ORDER')}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {peckingOrders.map((item) => (
                  <div className="checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.peckingOrders?.includes(item.value)}
                        onClick={() => onChangeFilter('peckingOrders', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger={t('RACES')}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                <Slider
                  onChange={(value: number[]) => onChangeFilter('races', value, 'range')}
                  value={filters.races}
                  range
                  min={0}
                  max={999}
                  allowCross={false}
                />
                <div className="row mt-2">
                  <div className="col-6">
                    <input
                      type="number"
                      id=""
                      value={filters.races[0]}
                      min={0}
                      max={filters.races[1]}
                      onChange={(e) => onChangeFilter(
                        'races',
                        [
                          e.target.value ? Number(e.target.value) : 0,
                          filters.races[1],
                        ],
                        'range',
                      )}
                      className="form-control amount_min100"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="text"
                      id=""
                      value={filters.races[1]}
                      min={filters.races[0]}
                      max={999}
                      onChange={(e) => onChangeFilter(
                        'races',
                        [
                          filters.races[0],
                          e.target.value ? Number(e.target.value) : 0,
                        ],
                        'range',
                      )}
                      className="form-control amount_max100"
                    />
                  </div>
                </div>
              </Collapsible>
              <Collapsible
                trigger={t('PLACED')}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                <Slider
                  onChange={(value: number[]) => onChangeFilter('placed', value, 'range')}
                  value={filters.placed}
                  range
                  min={0}
                  max={999}
                  allowCross={false}
                />
                <div className="row mt-2">
                  <div className="col-6">
                    <input
                      type="number"
                      id=""
                      value={filters.placed[0]}
                      min={0}
                      max={filters.placed[1]}
                      onChange={(e) => onChangeFilter(
                        'placed',
                        [
                          e.target.value ? Number(e.target.value) : 0,
                          filters.placed[1],
                        ],
                        'range',
                      )}
                      className="form-control amount_min100"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="text"
                      id=""
                      value={filters.placed[1]}
                      min={filters.placed[0]}
                      max={999}
                      onChange={(e) => onChangeFilter(
                        'placed',
                        [
                          filters.placed[0],
                          e.target.value ? Number(e.target.value) : 0,
                        ],
                        'range',
                      )}
                      className="form-control amount_max100"
                    />
                  </div>
                </div>
              </Collapsible>
              <Collapsible
                trigger={t('PLACE_PERCENTAGE')}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                <Slider
                  onChange={(value: number[]) => onChangeFilter('placePercentage', value, 'range')}
                  value={filters.placePercentage}
                  range
                  min={0}
                  max={100}
                  allowCross={false}
                  step={0.1}
                />
                <div className="row mt-2">
                  <div className="col-6">
                    <input
                      type="number"
                      id=""
                      value={filters.placePercentage[0]}
                      min={0}
                      max={filters.placePercentage[1]}
                      onChange={(e) => onChangeFilter(
                        'placePercentage',
                        [
                          e.target.value ? Number(e.target.value) : 0,
                          filters.placePercentage[1],
                        ],
                        'range',
                      )}
                      className="form-control amount_min100"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="text"
                      id=""
                      value={filters.placePercentage[1]}
                      min={filters.placePercentage[0]}
                      max={100}
                      onChange={(e) => onChangeFilter(
                        'placePercentage',
                        [
                          filters.placePercentage[0],
                          e.target.value ? Number(e.target.value) : 0,
                        ],
                        'range',
                      )}
                      className="form-control amount_max100"
                    />
                  </div>
                </div>
              </Collapsible>
              <Collapsible
                trigger={t('WINNINGS')}
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                <Slider
                  onChange={(value: number[]) => onChangeFilter('winnings', value, 'range')}
                  value={filters.winnings}
                  range
                  min={0}
                  max={100000}
                  allowCross={false}
                  step={0.1}
                />
                <div className="row mt-2">
                  <div className="col-6">
                    <input
                      type="number"
                      id=""
                      value={filters.winnings[0]}
                      min={0}
                      max={filters.winnings[1]}
                      onChange={(e) => onChangeFilter(
                        'winnings',
                        [
                          e.target.value ? Number(e.target.value) : 0,
                          filters.winnings[1],
                        ],
                        'range',
                      )}
                      className="form-control amount_min100"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="text"
                      id=""
                      value={filters.winnings[1]}
                      min={filters.winnings[0]}
                      max={100000}
                      onChange={(e) => onChangeFilter(
                        'winnings',
                        [
                          filters.winnings[0],
                          e.target.value ? Number(e.target.value) : 0,
                        ],
                        'range',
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
              contentInnerClassName="pt-2"
            >
              <Collapsible
                trigger="Gender"
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {genders.map((item) => (
                  <div className="checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.genders?.includes(item.value)}
                        onClick={() => onChangeFilter('genders', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger="Color"
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {colors.map((item) => (
                  <div className="checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.colors?.includes(item.value)}
                        onClick={() => onChangeFilter('colors', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger="Eyes"
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {eyes.map((item) => (
                  <div className="checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.eyes?.includes(item.value)}
                        onClick={() => onChangeFilter('eyes', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger="Comb"
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {combs.map((item) => (
                  <div className="checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.combs?.includes(item.value)}
                        onClick={() => onChangeFilter('combs', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger="Wattle"
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {wattles.map((item) => (
                  <div className="checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.wattles?.includes(item.value)}
                        onClick={() => onChangeFilter('combs', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger="Beak"
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {beaks.map((item) => (
                  <div className="checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.beaks?.includes(item.value)}
                        onClick={() => onChangeFilter('beaks', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger="Beak Accessory"
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {accessories.map((item) => (
                  <div className="checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.accessories?.includes(item.value)}
                        onClick={() => onChangeFilter('accessories', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger="Background"
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {backgrounds.map((item) => (
                  <div className="checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
                        checked={filters.backgrounds?.includes(item.value)}
                        onClick={() => onChangeFilter('backgrounds', item.value, 'array')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger="Stripes"
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {stripes.map((item) => (
                  <div className="checkbox" key={item.label}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.label}
                        checked={!!filters.stripes === item.value}
                        onClick={() => onChangeFilter('stripes', item.value, 'single')}
                      />
                      {item.label}
                    </label>
                  </div>
                ))}
              </Collapsible>
              <Collapsible
                trigger="Legs"
                triggerTagName="div"
                triggerClassName="sub"
                triggerOpenedClassName="sub is-open"
                contentInnerClassName="p-2"
              >
                {legs.map((item) => (
                  <div className="checkbox" key={item.value}>
                    <label>
                      <input
                        type="checkbox"
                        value={item.value}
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
      <div className="preference-list">
        <div className="preference-header">
          <div className="grid-button">
            <a onClick={() => setShowFilters(!showFilters)} className="btn btn-default">
              <span className="fa fa-sliders" />
            </a>
          </div>
          <div className="potential-chickens">
            {t('POTENTIAL_CHICKENS')}
            : 12
          </div>
        </div>
        <div className="preference-group">
          <h3>{t('KEY_TRAITS')}</h3>
          <div className="group-item">
            <h5>
              {t('HERITAGE')}
              :
            </h5>
            <p>{!filters.heritages?.length ? t('ANY') : filters.heritages.join(', ')}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('PERFECTION')}
              :
            </h5>
            <p>{!filters.perfection?.length ? t('ANY') : `${filters.perfection[0]} ~ ${filters.perfection[1]}`}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('STOCK')}
              :
            </h5>
            <p>{!filters.stocks?.length ? t('ANY') : filters.stocks.join(', ')}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('TALENT')}
              :
            </h5>
            <p>{!filters.talents?.length ? t('ANY') : filters.talents.join(', ')}</p>
          </div>
        </div>
        <div className="preference-group">
          <h3>{t('RACE_PERFORMANCE')}</h3>
          <div className="group-item">
            <h5>
              {t('PECKING_ORDER')}
              :
            </h5>
            <p>{!filters.peckingOrders?.length ? t('ANY') : filters.peckingOrders.join(', ')}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('RACES')}
              :
            </h5>
            <p>{!filters.races?.length ? t('ANY') : `${filters.races[0]} ~ ${filters.races[1]}`}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('PLACED')}
              :
            </h5>
            <p>{!filters.placed?.length ? t('ANY') : `${filters.placed[0]} ~ ${filters.placed[1]}`}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('PLACE_PERCENTAGE')}
              :
            </h5>
            <p>{!filters.placePercentage?.length ? t('ANY') : `${filters.placePercentage[0]} ~ ${filters.placePercentage[1]}`}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('WINNINGS')}
              :
            </h5>
            <p>{!filters.winnings?.length ? t('ANY') : `$${filters.winnings[0]} ~ $${filters.winnings[1]}`}</p>
          </div>
        </div>
        <div className="preference-group">
          <h3>{t('APPEARANCE')}</h3>
          <div className="group-item">
            <h5>
              {t('GENDER')}
              :
            </h5>
            <p>{!filters.genders?.length ? t('ANY') : filters.genders.join(', ')}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('COLOR')}
              :
            </h5>
            <p>{!filters.colors?.length ? t('ANY') : filters.colors.join(', ')}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('EYES')}
              :
            </h5>
            <p>{!filters.eyes?.length ? t('ANY') : filters.eyes.join(', ')}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('COMB')}
              :
            </h5>
            <p>{!filters.combs?.length ? t('ANY') : filters.combs.join(', ')}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('WATTLE')}
              :
            </h5>
            <p>{!filters.wattles?.length ? t('ANY') : filters.wattles.join(', ')}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('BEAK')}
              :
            </h5>
            <p>{!filters.beaks?.length ? t('ANY') : filters.beaks.join(', ')}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('BEAK_ACCESSORY')}
              :
            </h5>
            <p>{!filters.accessories?.length ? t('ANY') : filters.accessories.join(', ')}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('BACKGROUND')}
              :
            </h5>
            <p>{!filters.backgrounds?.length ? t('ANY') : filters.backgrounds.join(', ')}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('STRIPES')}
              :
            </h5>
            <p>{!filters.stripes?.length ? t('ANY') : filters.stripes.join(', ')}</p>
          </div>
          <div className="group-item">
            <h5>
              {t('LEGS')}
              :
            </h5>
            <p>{!filters.legs?.length ? t('ANY') : filters.legs.join(', ')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
