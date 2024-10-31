import React, {
  useEffect, useState, useCallback, useMemo,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import Countdown from 'react-countdown';
import ReactTooltip from 'react-tooltip';

import {
  RacesActions,
  ExchangeActions,
} from 'src/store/common/action';

import { ViewChicken } from 'src/modals/viewChicken';
import { getChickenName } from 'src/utils/chicken';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import * as utils from 'src/utils/utils';
import {
  incomingRacesSelector,
  isFetchingRaceSelector,
  isIncomingRacesReachedSelector,
  totalIncomingRaceCountSelector,
} from 'src/store/races/selector';
import { exchangeRateSelector } from 'src/store/exchange/selector';
import { isAssignedSelector } from 'src/store/lane/selector';
import { getIncomingRacesRequest } from 'src/store/races/reducer';
import { checkIsDeployingRequest } from 'src/store/races/action';
import { useEnterRaceContext } from 'src/contexts/enterRace';
import { toast } from 'react-toastify';
import { isLoggedInSelector, userWalletSelector } from 'src/store/userWallet/selector';
import { getCoopsRequest } from 'src/store/coop/reducer';
import { getLastTournamentRequest } from 'src/store/tournament/reducer';
import { IMAGES_URL } from 'src/constant/images';
import { useTranslation } from 'react-i18next';

import { ChickenImg } from 'src/components/chickenImg';
import { Link } from 'react-router-dom';
import { useCurrency } from 'src/contexts/currency';
import { RaceCapacityProgress } from 'src/components/race-capacity-progress';
import { RaceBawkInfo } from 'src/components/race-bawk-info';
import { CopyIcon } from 'src/components/copy-icon';
import { useThemeContext } from 'src/contexts/theme';
import moment from 'moment-timezone';
import { useRaceFilter } from 'src/contexts/raceFilter';
import { EventsEnum, events } from 'src/events';
import { AddToCalendar } from 'src/components/add-to-calendar';
import { racingCompanies } from 'src/constant/companies';
import { useMediaQuery } from 'react-responsive';
import { RaceLoading } from './race-loading';

export function IncomingRaces() {
  const dispatch = useDispatch();
  const coinRate = useSelector(exchangeRateSelector);
  const isAssigned = useSelector(isAssignedSelector);
  const isFetching = useSelector(isFetchingRaceSelector);
  const isReached = useSelector(isIncomingRacesReachedSelector);
  const races = useSelector(incomingRacesSelector);
  const total = useSelector(totalIncomingRaceCountSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const userWallet = useSelector(userWalletSelector);

  const showEnterButton = useMediaQuery({ minWidth: 1200 });
  const { filters, onlyMyChickens } = useRaceFilter();
  const { themeColors } = useThemeContext();

  const { currency, currencyElement } = useCurrency();
  const [page, setPage] = useState(1);
  const [openedRace, setOpenedRace] = useState<any>();
  const [selectedChicken, setSelectedChicken] = useState<any>();
  const [limit] = useState(10);
  const [openViewChicken, setOpenViewChicken] = useState(false);
  const [sort] = useState<any>({ field: 'scheduleAt', order: 'ASC' });
  const jewelPrice = useMemo(() => coinRate?.jewel || 0, [coinRate]);

  const filter = useMemo(() => JSON.stringify({
    ...filters,
    peckingOrder: filters.po?.map((item) => item.value) || [],
    distance: filters.distance?.map((item) => item.value) || [],
    terrain: filters.terrain?.map((item) => item.value) || [],
    status: 'open',
    userWalletId: onlyMyChickens ? userWallet?.id : undefined,
    fee_min: filters.fee_min ? currency === 'USD' ? Number(filters?.fee_min) / jewelPrice : Number(filters?.fee_min) : undefined,
    fee_max: filters.fee_max ? currency === 'USD' ? Number(filters?.fee_max) / jewelPrice : Number(filters?.fee_max) : undefined,
    prize_min: filters.prize_min ? currency === 'USD' ? Number(filters?.prize_min) / jewelPrice : Number(filters?.prize_min) : undefined,
    prize_max: filters.prize_max ? currency === 'USD' ? Number(filters?.prize_max) / jewelPrice : Number(filters?.prize_max) : undefined,
    isIncoming: true,
  }), [filters, jewelPrice, currency, onlyMyChickens, userWallet]);

  const { onEnter } = useEnterRaceContext();

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isFetching || isReached) return;

    onFetchActiveRaces(page + 1);
  }, isFetching);

  const onFetchActiveRaces = useCallback(
    (pageNumber: number) => {
      setPage(pageNumber);
      dispatch(
        getIncomingRacesRequest({
          page: pageNumber,
          limit,
          filter,
          sort,
        }),
      );
    },
    [dispatch, filter, limit, sort],
  );

  const onRefresh = useCallback(() => {
    onFetchActiveRaces(1);
    dispatch(checkIsDeployingRequest());
    dispatch(getLastTournamentRequest(null));

    if (isLoggedIn) {
      dispatch(getCoopsRequest({}));
    }
  }, [dispatch, onFetchActiveRaces, isLoggedIn]);

  // const toggleCurrency = useCallback(() => {
  //   setCurrency(currency === Currency.USD ? Currency.JEWELS : Currency.USD);
  // }, [currency, setCurrency]);

  const raceTimerDurationRenderer = ({
    days, hours, minutes, seconds, completed,
  }) => {
    if (completed) {
      return <div>SCHEDULED</div>;
    }

    let text = '';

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
        <div><small>CLOSE IN</small></div>
        <div className="flex items-center">
          {text}
        </div>
      </div>
    );
  };

  const onEnterChicken = (race: any) => {
    setOpenedRace(race);
    onEnter(race);
  };

  const updateOpenedRace = useCallback(() => {
    if (!openedRace) {
      return;
    }

    const openedRaceToUpdate = races.find(
      (race: any) => race.id === openedRace.id,
    );
    if (openedRaceToUpdate) {
      setOpenedRace(openedRaceToUpdate);
    }
  }, [openedRace, races]);

  const showTokenDetail = (chicken) => {
    setSelectedChicken(chicken);
    setOpenViewChicken(true);
  };

  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.RACES.OPEN_RACES' });

  useEffect(() => {
    onFetchActiveRaces(1);
  }, [onFetchActiveRaces]);

  useEffect(() => {
    if (!isAssigned) return;

    if (openedRace) {
      dispatch(
        RacesActions.refreshRaceAction(openedRace.id),
      );
    } else {
      onRefresh();
    }
  }, [dispatch, isAssigned, onRefresh, openedRace]);

  useEffect(() => {
    dispatch(ExchangeActions.getCoinRequest({}));
  }, [dispatch]);

  useEffect(() => {
    updateOpenedRace();
  }, [updateOpenedRace]);

  useEffect(() => {
    events.on(EventsEnum.RefreshRaceList, onRefresh);

    return () => events.off(EventsEnum.RefreshRaceList, onRefresh);
  }, [onRefresh]);

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>
          {t('TITLE')}
        </title>
      </Helmet>

      <div className="races-table" id="races-table">
        {races.map((race, index) => {
          const lanes = race.lanes.filter((lane) => lane.chickenId);
          const raceTimes = moment(race.raceScheduleTime).calendar().split(' at ');
          const raceLink = utils.getRaceUrl(race.id);
          const racingCompany = racingCompanies.find((company) => company.id === race.bawkStakingCompanyId);
          return (
            <div className="race" key={race.id} onClick={() => setOpenedRace(race)}>
              <div
                data-target={`#race-lanes-${race.id}`}
                aria-controls={`race-lanes-${race.id}`}
                aria-expanded="false"
                aria-label="Toggle navigation"
                data-toggle="collapse"
              >
                <div className="race-row">
                  {race.raceScheduleTime && (
                    <>
                      <div className="race-schedule-at">
                        <div>
                          <div>{raceTimes[0]}</div>
                          <div>
                            <b>{raceTimes[1]}</b>
                          </div>
                        </div>
                        <Countdown
                          date={race.raceScheduleTime}
                          renderer={raceTimerDurationRenderer}
                        />
                      </div>
                      <div className="race-separator" />
                    </>
                  )}
                  <div className="race-info flex-1">
                    <div>
                      <div className="race-title">
                        <b>{race.name}</b>
                        <CopyToClipboard
                          onCopy={() => toast.success(`Copied link for "${race.name}"`)}
                          text={raceLink}
                        >
                          <div className="copy-icon" onClick={(e) => e.stopPropagation()}>
                            <CopyIcon color={themeColors.raceText} />
                          </div>
                        </CopyToClipboard>

                        {race.scheduleAt && (
                          <>
                            <div className="race-line-separator" />
                            <AddToCalendar
                              title={`Chicken Derby - ${race.name}`}
                              location={raceLink}
                              url={raceLink}
                              startTime={race.scheduleAt}
                              endTime={moment.utc(race.scheduleAt).add(10, 'minutes').toISOString()}
                              description={`Chicken Derby - ${race.name}`}
                            />
                          </>
                        )}
                        <ReactTooltip
                          id={`racing-company-name-${race.id}`}
                          place="bottom"
                          effect="solid"
                        />
                      </div>
                      <div>
                        <small>{racingCompany?.name || ''}</small>
                      </div>
                    </div>
                    <div className="capacity">
                      <RaceCapacityProgress race={race} />
                      {race.eligibleChickens > 0 && (
                        <>
                          <div className="race-line-separator" />
                          <div className="eligible-chickens">
                            {race.eligibleChickens}
                            {' '}
                            {`Chicken${race.eligibleChickens > 1 ? 's' : ''} Available`}
                            {' '}
                            {race.eligibleLevel >= 2 ? '🔥🔥' : race.eligibleLevel >= 1 ? '🔥' : ''}
                          </div>
                        </>
                      )}
                    </div>
                    <div className="race-properties">
                      <div className="flex items-center">
                        <small>PO:</small>
                        <div className="race-tag">
                          {race.peckingOrder}
                        </div>
                      </div>
                      <div className="race-line-separator" />
                      <div className="flex items-center">
                        <small>Terrain:</small>
                        <div className="race-tag">
                          {race.terrain.name}
                        </div>
                      </div>
                      <div className="race-line-separator" />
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
                  {showEnterButton && (
                    <>
                      <div className="race-separator" />
                      <div className="flex items-center">
                        <a
                          className="btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            onEnterChicken(race);
                          }}
                          rel="noreferrer"
                        >
                          {t('ENTER_RACE')}
                        </a>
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
                {!showEnterButton && (
                  <div className="enter-race-container">
                    <div
                      className="btn"
                      onClick={() => onEnterChicken(race)}
                    >
                      {t('ENTER_RACE')}
                    </div>
                  </div>
                )}
                {lanes.length > 0 && (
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
                )}
              </div>
            </div>
          );
        })}
        <RaceLoading count={isFetching ? Math.min(!total ? 3 : total - races.length, 3) : 0} />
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
