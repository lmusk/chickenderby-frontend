import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Countdown from 'react-countdown';
import { Helmet } from 'react-helmet';
import { CopyToClipboard } from 'react-copy-to-clipboard';

import { ViewChicken } from 'src/modals/viewChicken';

import {
  ExchangeActions,
} from 'src/store/common/action';
import { IMAGES_URL } from 'src/constant/images';
import { getChickenName } from 'src/utils/chicken';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import * as utils from 'src/utils/utils';
import {
  isFetchingRaceSelector,
  scheduledRacesSelector,
  totalScheduledRaceCountSelector,
} from 'src/store/races/selector';
import { exchangeRateSelector } from 'src/store/exchange/selector';
import { getScheduledRacesRequest } from 'src/store/races/reducer';
import { checkIsDeployingRequest } from 'src/store/races/action';
import { userWalletSelector } from 'src/store/userWallet/selector';
import { toast } from 'react-toastify';
import { getLastTournamentRequest } from 'src/store/tournament/reducer';
import { useTranslation } from 'react-i18next';

import { ChickenImg } from 'src/components/chickenImg';
import { Link } from 'react-router-dom';
import { useCurrency } from 'src/contexts/currency';
import { CopyIcon } from 'src/components/copy-icon';
import { useThemeContext } from 'src/contexts/theme';
import { RaceBawkInfo } from 'src/components/race-bawk-info';
import { useRaceFilter } from 'src/contexts/raceFilter';
import { EventsEnum, events } from 'src/events';
import { racingCompanies } from 'src/constant/companies';
import ReactTooltip from 'react-tooltip';
import { useMediaQuery } from 'react-responsive';
import { RaceCapacityProgress } from 'src/components/race-capacity-progress';
import { RaceLoading } from './race-loading';

export function ScheduledRaces() {
  const dispatch = useDispatch();
  const coinRate = useSelector(exchangeRateSelector);
  const isFetching = useSelector(isFetchingRaceSelector);
  const races = useSelector(scheduledRacesSelector);
  const racesTotal = useSelector(totalScheduledRaceCountSelector);
  const userWallet = useSelector(userWalletSelector);
  const { currency, currencyElement } = useCurrency();
  const showWatchButton = useMediaQuery({ minWidth: 1200 });

  const { themeColors } = useThemeContext();
  const { filters, onlyMyChickens } = useRaceFilter();

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [selectedChicken, setSelectedChicken] = useState<any>();
  const [openViewChicken, setOpenViewChicken] = useState(false);
  const [sort] = useState<any>({ field: 'startsAt', order: 'ASC' });
  const jewelPrice = useMemo(() => coinRate?.jewel || 0, [coinRate]);

  const filter = useMemo(() => JSON.stringify({
    ...filters,
    peckingOrder: filters.po?.map((item) => item.value) || [],
    distance: filters.distance?.map((item) => item.value) || [],
    terrain: filters.terrain?.map((item) => item.value) || [],
    status: 'scheduled',
    userWalletId: onlyMyChickens ? userWallet?.id : undefined,
    fee_min: filters.fee_min ? currency === 'USD' ? Number(filters?.fee_min) / jewelPrice : Number(filters?.fee_min) : undefined,
    fee_max: filters.fee_max ? currency === 'USD' ? Number(filters?.fee_max) / jewelPrice : Number(filters?.fee_max) : undefined,
    prize_min: filters.prize_min ? currency === 'USD' ? Number(filters?.prize_min) / jewelPrice : Number(filters?.prize_min) : undefined,
    prize_max: filters.prize_max ? currency === 'USD' ? Number(filters?.prize_max) / jewelPrice : Number(filters?.prize_max) : undefined,
  }), [filters, jewelPrice, currency, onlyMyChickens, userWallet]);

  const onFetchScheduledRaces = useCallback((pageNumber: number) => {
    setPage(pageNumber);

    dispatch(
      getScheduledRacesRequest({
        page: pageNumber,
        limit,
        filter,
        sort,
      }),
    );
  }, [dispatch, filter, limit, sort]);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isFetching) return;

    if (racesTotal > races.length) {
      onFetchScheduledRaces(page + 1);
    }
  }, isFetching);

  const onRefresh = useCallback(() => {
    onFetchScheduledRaces(1);
    dispatch(checkIsDeployingRequest());
    dispatch(getLastTournamentRequest(null));
  }, [dispatch, onFetchScheduledRaces]);

  const showTokenDetail = (chicken) => {
    setSelectedChicken(chicken);
    setOpenViewChicken(true);
  };

  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.RACES.SCHEDULED' });

  useEffect(() => {
    onFetchScheduledRaces(1);
  }, [onFetchScheduledRaces]);

  useEffect(() => {
    dispatch(ExchangeActions.getCoinRequest({}));
    dispatch(checkIsDeployingRequest());
  }, [dispatch]);

  useEffect(() => {
    events.on(EventsEnum.RefreshRaceList, onRefresh);

    return () => events.off(EventsEnum.RefreshRaceList, onRefresh);
  }, [onRefresh]);

  // Renderer callback with condition
  const raceTimerDurationRenderer = ({
    days, hours, minutes, seconds, completed,
  }) => {
    let text = '';

    if (completed) {
      return 'Live';
    }

    if (days) {
      text = `${days}D ${hours}H ${minutes}M`;
    } else if (hours) {
      text = `${hours}H ${minutes}M`;
    } else if (minutes) {
      text = `${minutes}M ${seconds}S`;
    } else {
      text = `${seconds}S`;
    }

    // Render a countdown
    return (
      <div>
        <small className="mr-4">Starts In</small>
        {text}
      </div>
    );
  };

  const watchButtonRenderer = ({ props, item }) => {
    if (props.completed) {
      const url = utils.getGameViewerUrl(item.id);

      return (
        <a
          onClick={(e) => {
            e.stopPropagation();
            window.open(url);
          }}
          className="btn"
        >
          {t('WATCH')}
        </a>
      );
    }
    // Render a countdown
    return (
      <button className="btn disabled" type="button">
        {t('WATCH')}
      </button>
    );
  };

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{t('TITLE')}</title>
      </Helmet>
      <div className="races-table" id="races-table">
        {races.map((race, index) => {
          const lanes = race.lanes.filter((lane) => lane.chickenId);
          const racingCompany = racingCompanies.find((company) => company.id === race.bawkStakingCompanyId);

          return (
            <div className="race" key={race.id}>
              <div
                data-target={`#race-lanes-${race.id}`}
                aria-controls={`race-lanes-${race.id}`}
                aria-expanded="false"
                aria-label="Toggle navigation"
                data-toggle="collapse"
              >
                <div className="race-row">
                  <div className="race-info flex-1">
                    <div>
                      <div className="race-title">
                        <b>{race.name}</b>
                        <CopyToClipboard
                          onCopy={() => toast.success(`Copied link for "${race.name}"`)}
                          text={utils.getRaceUrl(race.id)}
                        >
                          <div className="copy-icon" onClick={(e) => e.stopPropagation()}>
                            <CopyIcon color={themeColors.raceText} />
                          </div>
                        </CopyToClipboard>
                        <ReactTooltip
                          id={`racing-company-name-${race.id}`}
                          place="bottom"
                          effect="solid"
                        />
                      </div>
                    </div>
                    <Countdown
                      date={race.raceStartTime}
                      renderer={raceTimerDurationRenderer}
                    />
                  </div>
                  <div className="race-separator" />
                  <div className="race-info flex-1 justify-between">
                    <div className="flex items-center">
                      <div className="company-name">{racingCompany?.name || ''}</div>
                    </div>
                    <RaceCapacityProgress race={race} />
                    <div className="race-properties">
                      <div className="flex items-center">
                        <small>PO:</small>
                        <div className="race-tag">
                          {race.peckingOrder}
                        </div>
                      </div>
                      <div className="flex items-center">
                        <small>Terrain:</small>
                        <div className="race-tag">
                          {race.terrain.name}
                        </div>
                      </div>
                      <div className="flex items-center">
                        <small>Distance</small>
                        <div className="race-tag">
                          {`${race.distance}m`}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="race-prices">
                    <div className="price-item">
                      Prize Pool:
                      <span>
                        {utils.formatTokenAmount(race.prizePool, coinRate, race.coinType, currency)}
                      </span>
                      {currencyElement(currency)}
                    </div>
                    <div className="price-item">
                      Entry:
                      <div>
                        {utils.formatTokenAmount(race.fee, coinRate, race.coinType, currency)}
                      </div>
                      {currencyElement(currency)}
                    </div>
                    <div className="price-item">
                      Reward:
                      <div>{utils.formatNumber(race.totalBawks, '0,0.00a')}</div>
                      <img className="bawk-icon" src={IMAGES_URL.BAWK} alt="bawk" />
                    </div>
                  </div>
                  {showWatchButton && (
                    <>
                      <div className="race-separator" />
                      <div className="flex items-center">
                        <Countdown
                          date={race.raceStartTime}
                          renderer={(props) => watchButtonRenderer({ props, item: race })}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
              <div
                className="race-lanes collapse"
                data-parent="#races-table"
                id={`race-lanes-${race.id}`}
              >
                {!showWatchButton && (
                  <div className="enter-race-container">
                    <Countdown
                      date={race.raceStartTime}
                      renderer={(props) => watchButtonRenderer({ props, item: race })}
                    />
                  </div>
                )}
                <div className="lane">
                  <table>
                    {lanes.map((lane) => (
                      <ChickenInfo
                        key={lane.id}
                        lane={lane}
                        onClick={() => {
                          showTokenDetail({
                            ...lane.chicken,
                            clothingImage: lane.clothingImage,
                            userWallet: lane.userWallet,
                            userWalletId: lane.userWalletId,
                          });
                        }}
                      />
                    ))}
                  </table>

                </div>
              </div>
            </div>
          );
        })}
        <RaceLoading count={isFetching ? Math.min(!racesTotal ? 3 : racesTotal - races.length, 3) : 0} />
      </div>
      <div ref={lastElementRef} />
      <ViewChicken
        chicken={selectedChicken}
        open={openViewChicken}
        onClose={() => setOpenViewChicken(false)}
      />
    </>
  );
}

function ChickenInfo({ lane, onClick = () => { } }: { lane: any, onClick?: () => void }) {
  const attributes = useMemo(() => [{
    name: 'Heritage',
    value: lane.chicken?.heritage,
  }, {
    name: 'Talent',
    value: lane.chicken?.talent,
  }, {
    name: 'Perfection',
    value: `${lane.chicken?.perfection}%`,
  }, {
    name: 'History',
    value: `${lane.chicken?.firsts || 0}/${lane.chicken?.seconds || 0}/${lane.chicken?.thirds || 0}`,
  }, {
    name: 'Races',
    value: lane.chicken?.races,
  }], [lane]);

  return (
    <tr
      key={lane.id}
      onClick={() => onClick()}
    >
      <td>
        <div className="label">Lane</div>
        <div>{lane.laneNumber}</div>
      </td>
      <td>
        <div className="flex items-center name">
          <ChickenImg src={lane.clothingImage || lane.chicken.image} size={45} />
          <div className="ml-2">
            <div className="label">Name</div>
            <div>{getChickenName(lane.chicken)}</div>
          </div>
        </div>
      </td>
      <td>
        <div className="label">Owner</div>
        <Link to={`/user-profile/${lane.userWalletId}`} onClick={(e) => e.stopPropagation()}>
          {utils.getUserName(lane.userWalletId, lane.userWallet?.username)}
        </Link>
      </td>
      {attributes.map((attr) => (
        <td key={attr.name}>
          <div className="label">{attr.name}</div>
          <div>{attr.value}</div>
        </td>
      ))}
    </tr>
  );
}
