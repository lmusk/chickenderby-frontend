import React from 'react';
import { useChickenStatsFilter } from 'src/contexts/statsFilter';
import moment from 'moment-timezone';
import './styles.css';
import { useCurrency } from 'src/contexts/currency';
import { OverallPerformance } from './overallPerformance';
import { TerrainPerformance } from './terrainPerformance';
import { DistancePerformance } from './distancePerformance';

export function ChickenStats() {
  const { openChickenStatsFilter, clearFilter, filter } = useChickenStatsFilter();
  const { currency, currencyElement } = useCurrency();

  return (
    <div>
      <div className="flex">
        <div className="filter-btns flex-1">
          {filter?.peckingOrder?.length > 0 && (
            <div className="buttons d-inline-block">
              <button className="btn" type="button">
                Pecking Order:
                {' '}
                <span className="selected-text">
                  {filter.peckingOrder.join(', ')}
                </span>
                <i
                  className="fa fa-times"
                  onClick={() => clearFilter('peckingOrder')}
                />
              </button>
            </div>
          )}
          {filter?.terrain?.length > 0 && (
            <div className="buttons d-inline-block">
              <button className="btn" type="button">
                Terrain:
                {' '}
                <span className="selected-text">
                  {filter.terrain.join(', ')}
                </span>
                {' '}
                <i
                  className="fa fa-times"
                  onClick={() => clearFilter('terrain')}
                />
              </button>
            </div>
          )}
          {filter?.distance?.length > 0 && (
            <div className="buttons d-inline-block">
              <button className="btn" type="button">
                Distance:
                {' '}
                <span className="selected-text">
                  {filter.distance.join(', ')}
                </span>
                <i
                  className="fa fa-times"
                  onClick={() => clearFilter('distance')}
                />
              </button>
            </div>
          )}
          {filter?.startDate && filter?.endDate && (
            <div className="buttons d-inline-block">
              <button className="btn" type="button">
                Date:
                {' '}
                <span className="selected-text">
                  {`${moment(filter.startDate).format('YYYY-MM-DD')} ~ ${moment(filter.endDate).format('YYYY-MM-DD')}`}
                </span>
                <i
                  className="fa fa-times"
                  onClick={() => clearFilter('date')}
                />
              </button>
            </div>
          )}
          {filter?.capacityMin > 0 && (
            <div className="buttons d-inline-block">
              <button className="btn" type="button">
                Capacity Min:
                {' '}
                <span className="selected-text">
                  {filter.capacityMin}
                </span>
                <i
                  className="fa fa-times"
                  onClick={() => clearFilter('capacityMin')}
                />
              </button>
            </div>
          )}
          {filter?.capacityMax > 0 && (
            <div className="buttons d-inline-block">
              <button className="btn" type="button">
                Capacity Max:
                {' '}
                <span className="selected-text">
                  {filter.capacityMax}
                </span>
                <i
                  className="fa fa-times"
                  onClick={() => clearFilter('capacityMax')}
                />
              </button>
            </div>
          )}
          {filter?.feeMin > 0 && (
            <div className="buttons d-inline-block">
              <button className="btn" type="button">
                Fee Min:
                {' '}
                <span className="selected-text">
                  {filter.feeMin}
                  {' '}
                  {currencyElement(currency)}
                </span>
                <i
                  className="fa fa-times"
                  onClick={() => clearFilter('feeMin')}
                />
              </button>
            </div>
          )}
          {filter?.feeMax > 0 && (
            <div className="buttons d-inline-block">
              <button className="btn" type="button">
                Fee Max:
                {' '}
                <span className="selected-text">
                  {filter.feeMax}
                  {' '}
                  {currencyElement(currency)}
                </span>
                <i
                  className="fa fa-times"
                  onClick={() => clearFilter('feeMax')}
                />
              </button>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={() => openChickenStatsFilter()}
          className="btn btn-filters"
        >
          <span className="fa fa-sliders" />
          {' '}
          Filters
        </button>
      </div>
      <div className="row">
        <div className="col-12">
          <OverallPerformance />
        </div>
        <div className="col-md-6">
          <TerrainPerformance />

        </div>
        <div className="col-md-6">
          <DistancePerformance />
        </div>
      </div>
    </div>
  );
}
