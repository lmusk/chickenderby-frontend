import React, {
  useCallback, useEffect, useMemo, useRef, useState,
} from 'react';
import { CloseIcon } from 'src/components/close-icon';
import { distances, racePeckingOrders, terrains } from 'src/constant';
import { useRaceFilter } from 'src/contexts/raceFilter';
import * as _ from 'lodash';
import { Col, Row } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { RaceFilter } from 'src/models/race-filter.type';
import { useCurrency } from 'src/contexts/currency';
import { EventsEnum, events } from 'src/events';
import { useSelector } from 'react-redux';
import { totalEarningsSelector, totalRacesSelector } from 'src/store/races/selector';
import * as utils from 'src/utils/utils';
import { exchangeRateSelector } from 'src/store/exchange/selector';
import { isLoggedInSelector } from 'src/store/userWallet/selector';
import './styles.css';
import { useThemeContext } from 'src/contexts/theme';
import { useLocation } from 'react-router';
import { Link } from 'react-router-dom';
import { RaceFilterSelect } from '../race-filter-select';
import { MenuCloseIcon } from '../menu-close-icon';
import { MenuIcon } from '../menu-icon';

export function RaceFilterSection({ showTotal = false }: { showTotal?: boolean }) {
  const totalWon = useSelector(totalEarningsSelector);
  const totalRaces = useSelector(totalRacesSelector);
  const coinRate = useSelector(exchangeRateSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const ref = useRef(null);
  const navRef = useRef<any>();

  const {
    onlyMyChickens, onChangeOnlyMyChickens, filters, onChangeFilters, clearFilter,
  } = useRaceFilter();
  const location = useLocation();
  const { theme } = useThemeContext();
  const { currency, currencyElement } = useCurrency();
  const { t } = useTranslation('translation', { keyPrefix: 'MODALS.FILTER_MODAL' });

  const isAvailableFilter = useMemo(() => filters?.po?.length
    || filters?.distance?.length
    || filters?.terrain?.length
    || filters?.fee_min
    || filters?.fee_max
    || filters?.prize_min
    || filters?.prize_max, [filters]);

  const [isOpenFilter, setIsOpenFilter] = useState(false);
  const [filterData, setFilterData] = useState<RaceFilter>({});
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [pathname, setPathname] = useState('/enter');

  const isLeaderboard = useMemo(() => pathname.includes('/leaderboard'), [pathname]);

  const onChangeValue = (name: string, value: any) => {
    const temp = _.cloneDeep(filterData);
    temp[name] = value;

    setFilterData(temp);
  };

  const onOpenFilter = () => {
    setFilterData({
      po: filters.po || [],
      distance: filters.distance || [],
      terrain: filters.terrain || [],
      fee_min: filters.fee_min || '',
      fee_max: filters.fee_max || '',
      prize_min: filters.prize_min || '',
      prize_max: filters.prize_max || '',
    });
    setIsOpenFilter(true);
  };

  const onRefresh = () => {
    events.emit(EventsEnum.RefreshRaceList);
  };

  const onFilter = useCallback(() => {
    onChangeFilters(filterData);
    setIsOpenFilter(false);
  }, [filterData, onChangeFilters]);

  const onReset = () => {
    setFilterData({
      po: [],
      distance: [],
      terrain: [],
      fee_min: '',
      fee_max: '',
      prize_min: '',
      prize_max: '',
    });
    onChangeFilters({});
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      const isSvg = event.target instanceof SVGElement;
      if (ref.current && !ref.current.contains(event.target) && !isSvg) {
        setIsOpenFilter(false);
      }

      if (isOpenMenu && navRef.current && !navRef.current.contains(event.target)) {
        setIsOpenMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [ref, navRef, isOpenMenu]);

  useEffect(() => {
    setPathname(location.pathname);
  }, [location]);

  return (
    <>
      <nav className={`navbar navbar-expand-sm navbar-${theme} race-menu`}>
        <div ref={navRef} className={`collapse navbar-collapse ${isOpenMenu ? 'open' : ''}`} id="race_menu">
          <ul className="navbar-nav navbar-left">
            <li className={`nav-item ${pathname.includes('/enter') ? 'active' : ''}`}>
              <Link to="./enter" onClick={() => setIsOpenMenu(false)}>Enter Race</Link>
            </li>
            <li className={`nav-item ${pathname.includes('/incoming') ? 'active' : ''}`}>
              <Link to="./incoming" onClick={() => setIsOpenMenu(false)}>Incoming</Link>
            </li>
            <li className={`nav-item ${pathname.includes('/scheduled') ? 'active' : ''}`}>
              <Link to="./scheduled" onClick={() => setIsOpenMenu(false)}>Scheduled</Link>
            </li>
            <li className={`nav-item ${pathname.includes('/results') ? 'active' : ''}`}>
              <Link to="./results" onClick={() => setIsOpenMenu(false)}>Results</Link>
            </li>
            <li className={`nav-item ${pathname.includes('/leaderboard') ? 'active' : ''}`}>
              <Link to="./leaderboard" onClick={() => setIsOpenMenu(false)}>Leaderboard</Link>
            </li>
            {/* <li className={`nav-item ${pathname.includes('/tournaments') ? 'active' : ''}`}>
                <Link to="./tournaments" onClick={() => setIsOpenMenu(false)}>{t('TOURNAMENTS')}</Link>
              </li> */}
          </ul>
        </div>
      </nav>
      {isLeaderboard
        ? (
          <div className="race-filter-container">
            <div className="race-filter-top">
              <div className="my-chickens-and-total flex-1">
                <div className="race-filter-toggles">
                  <button
                    onClick={() => setIsOpenMenu(true)}
                    className="navbar-toggler"
                    type="button"
                  >
                    {isOpenMenu ? <MenuCloseIcon color="#728EAC" /> : <MenuIcon color="#728EAC" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
        : (
          <div className="race-filter-container">
            <div className="race-filter-top">
              <div className="my-chickens-and-total flex-1">
                <div className="race-filter-toggles">
                  <button
                    onClick={() => setIsOpenMenu(true)}
                    className="navbar-toggler"
                    type="button"
                  >
                    {isOpenMenu ? <MenuCloseIcon color="#728EAC" /> : <MenuIcon color="#728EAC" />}
                  </button>
                  {isLoggedIn && (
                    <div className="my-chickens-toggle">
                      <label className="switch">
                        <input
                          type="checkbox"
                          className="switch-input"
                          checked={onlyMyChickens}
                          onChange={() => onChangeOnlyMyChickens(!onlyMyChickens)}
                        />
                        <span className="switch-label" />
                        <span className="switch-handle" />
                      </label>
                      <span className="label">
                        My Chickens
                      </span>
                    </div>
                  )}
                </div>
                {showTotal && (
                  <div className="total-results">
                    <div className="total-item">
                      <span>
                        {utils.formatNumber(totalRaces, '0,0')}
                      </span>
                      Races
                    </div>
                    <div className="total-item">
                      <span>
                        {utils.formatJewels(totalWon, coinRate, currency)}
                        {' '}
                        {currencyElement(currency)}
                      </span>
                      WON
                    </div>
                  </div>
                )}
              </div>
              <div className="filter-buttons">
                <button
                  className="btn btn-refresh"
                  type="button"
                  onClick={onRefresh}
                >
                  Refresh
                </button>
                <div className="filter-button-wrap">
                  <button
                    type="button"
                    onClick={() => onOpenFilter()}
                    className="btn btn-filters"
                  >
                    <span className="fa fa-sliders" />
                    Filters
                  </button>
                  <div ref={ref} className={`race-filter-modal ${isOpenFilter ? 'open' : ''}`}>
                    <div className="race-filter-modal-header">
                      Filter
                      <CloseIcon onClick={() => setIsOpenFilter(false)} />
                    </div>
                    <div className="race-filter-modal-body">
                      <Row>
                        <Col md="6">
                          <div className="form-group">
                            <label>{t('PECKING_ORDER')}</label>
                            <RaceFilterSelect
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
                            <RaceFilterSelect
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
                            <RaceFilterSelect
                              options={terrains}
                              value={filterData.terrain}
                              placeholder={t('SELECT_TERRAINS')}
                              onChange={(value) => onChangeValue('terrain', value)}
                            />
                          </div>
                        </Col>
                        <Col md="6">
                          <button type="button" className="btn btn-reset" onClick={() => onReset()}>
                            {t('RESET')}
                          </button>
                        </Col>
                        <Col md="6">
                          <button
                            type="button"
                            className="btn btn-filter"
                            onClick={() => onFilter()}
                          >
                            {t('FILTER')}
                          </button>
                        </Col>
                      </Row>
                    </div>
                  </div>
                </div>
              </div>

            </div>
            {isAvailableFilter && (
              <div className="filter-items">
                {filters?.po?.length > 0 && (
                  <div className="filter-item">
                    Pecking Order:
                    <span className="selected-text">
                      {filters?.po.map((item) => item.label).join(', ')}
                    </span>
                    <CloseIcon onClick={() => clearFilter('po')} />
                  </div>
                )}
                {filters?.distance?.length > 0 && (
                  <div className="filter-item">
                    Distance:
                    <span className="selected-text">
                      {filters?.distance.map((item) => item.label).join(', ')}
                    </span>
                    <CloseIcon onClick={() => clearFilter('distance')} />
                  </div>
                )}
                {filters?.terrain?.length > 0 && (
                  <div className="filter-item">
                    Terrain:
                    <span className="selected-text">
                      {filters?.terrain.map((item) => item.label).join(', ')}
                    </span>
                    <CloseIcon onClick={() => clearFilter('terrain')} />
                  </div>
                )}
                {filters?.fee_min && (
                  <div className="filter-item">
                    Fee Min:
                    <span className="selected-text">
                      {filters?.fee_min}
                      {' '}
                      {currencyElement(currency)}
                    </span>
                    <CloseIcon onClick={() => clearFilter('fee_min')} />
                  </div>
                )}
                {filters?.fee_max && (
                  <div className="filter-item">
                    Fee Max:
                    <span className="selected-text">
                      {filters?.fee_max}
                      {' '}
                      {currencyElement(currency)}
                    </span>
                    <CloseIcon onClick={() => clearFilter('fee_max')} />
                  </div>
                )}
                {filters?.prize_min && (
                  <div className="filter-item">
                    Prize Pool Min:
                    <span className="selected-text">
                      {filters?.prize_min}
                      {' '}
                      {currencyElement(currency)}
                    </span>
                    <CloseIcon onClick={() => clearFilter('prize_min')} />
                  </div>
                )}
                {filters?.prize_max && (
                  <div className="filter-item">
                    Prize Pool Max:
                    <span className="selected-text">
                      {filters?.prize_max}
                      {' '}
                      {currencyElement(currency)}
                    </span>
                    <CloseIcon onClick={() => clearFilter('prize_max')} />
                  </div>
                )}
                <div
                  className="btn-clear-all"
                >
                  <div
                    className="clear-all"
                    onClick={(e) => {
                      clearFilter('all');
                    }}
                  >
                    Clear All
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
    </>
  );
}
