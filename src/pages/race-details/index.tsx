import React, { useEffect, useMemo, useState } from 'react';
import './styles.css';
import { getRaceRequest } from 'src/store/races/reducer';
import { ExchangeActions } from 'src/store/common/action';
import { getLastTournamentRequest } from 'src/store/tournament/reducer';
import { useLocation, useNavigate, useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { raceSelector } from 'src/store/races/selector';
import { exchangeRateSelector } from 'src/store/exchange/selector';
import { isAssignedSelector } from 'src/store/lane/selector';
import { useCurrency } from 'src/contexts/currency';
import { useEnterRaceContext } from 'src/contexts/enterRace';
import { useTranslation } from 'react-i18next';
import {
  breakText,
  formatJewels,
  formatNumber,
  formatTokenAmount,
  getGameViewerUrl,
  getRaceUrl,
  getUserName,
} from 'src/utils/utils';
import { IMAGES_URL } from 'src/constant/images';
import { RaceBawkInfo } from 'src/components/race-bawk-info';
import { ChickenIcon } from 'src/components/chicken-icon';
import ordinal from 'ordinal';
import { getChickenName } from 'src/utils/chicken';
import { Link } from 'react-router-dom';
import { ChickenImg } from 'src/components';
import { startCase } from 'lodash';
import Countdown from 'react-countdown';
import { racingCompanies } from 'src/constant/companies';
import moment from 'moment-timezone';
import { AddToCalendar } from 'src/components/add-to-calendar';

type QueryParams = {
  id: string;
};

function NewRaceDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams<QueryParams>();

  const dispatch = useDispatch();
  const race = useSelector(raceSelector);
  const coinRate = useSelector(exchangeRateSelector);
  const isAssigned = useSelector(isAssignedSelector);
  const { currency, currencyElement } = useCurrency();

  const company = useMemo(() => racingCompanies.find((c) => c.id === race?.bawkStakingCompanyId), [race]);
  const raceLink = useMemo(() => (race ? getRaceUrl(race.id) : ''), [race]);
  const { onEnter } = useEnterRaceContext();

  const [isShowResult, setIsShowResults] = useState(false);

  const assignedLanes = useMemo(() => {
    const data = (race?.lanes.filter((lane) => lane.chickenId) || []).sort(
      (a, b) => {
        if (race.status !== 'finished' || !isShowResult) {
          return 1;
        }

        return a.position - b.position;
      },
    );

    return data;
  }, [race, isShowResult]);
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.RACE_DETAILS' });

  useEffect(() => {
    dispatch(getRaceRequest(id));
    dispatch(ExchangeActions.getCoinRequest({}));
  }, [dispatch, id]);

  useEffect(() => {
    if (isAssigned && id) {
      dispatch(ExchangeActions.getCoinRequest({}));
      dispatch(getRaceRequest(id));
    }
  }, [isAssigned, id, dispatch]);

  const renderScheduledCountDown = ({
    days, hours, minutes, seconds, completed,
  }) => {
    if (completed) {
      return (
        <a
          target="_blank"
          href={getGameViewerUrl(race.id)}
          className="btn btn-watch"
          rel="noreferrer"
        >
          {(t('WATCH'))}
        </a>
      );
    }
    // Render a countdown
    return (
      <h3>
        {String(days).padStart(2, '0')}
        :
        {String(hours).padStart(2, '0')}
        :
        {String(minutes).padStart(2, '0')}
        :
        {String(seconds).padStart(2, '0')}
      </h3>
    );
  };

  const raceTimer = ({
    days, hours, minutes, seconds, completed,
  }, prefix, completedText) => {
    if (completed) {
      return <p className="text-jewel-date">{completedText}</p>;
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
      <p className="text-jewel-date">{`${prefix} ${text}`}</p>
    );
  };

  const onRefresh = () => {
    if (!id) return;

    dispatch(getRaceRequest(id));
    dispatch(ExchangeActions.getCoinRequest({}));
    dispatch(getLastTournamentRequest(null));
  };

  const onGoBack = () => {
    if (location.key) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  function PeckingComp({ title, value }: { title: string, value: string }) {
    return (
      <p className="pecking-text">
        {title}
        :
        <span className="pecking-span-text">{value}</span>
      </p>
    );
  }
  function PrizePoolComp({
    title, value, icon, img,
  }: { title: string, value: string, icon?: any, img?: any }) {
    return (
      <div className="prize-pool-comp-div">
        <div className="prize-title">
          {icon && <img src={icon} alt="icon" />}
          <p>
            {title}
            :
          </p>
        </div>
        <div className="prize-val">
          <p>{value}</p>
          {img}
        </div>
      </div>
    );
  }
  function LaneComp({ lane }: { lane: any }) {
    const { chicken, position } = lane;

    const duration = chicken.cumulativeSegmentSize || 0;
    const earnings = lane?.raceEarnings
      ? `${formatJewels(lane?.raceEarnings, coinRate, currency)} `
      : null;
    const isShowLane = race?.status === 'scheduled' || (race?.status === 'finished' && !isShowResult);

    return (
      <div className="lane-comp-div">
        <div className="lane-info">
          {isShowLane && (
            <div className="lane-title">
              {t('LANE')}
              {' '}
              {lane.laneNumber}
            </div>
          )}
          {isShowResult && (
            <div className="lane-title">
              {ordinal(position)}
              {earnings && (
                <span className="lane-price">
                  {earnings}
                  {' '}
                  {currencyElement(currency)}
                </span>
              )}
            </div>
          )}
          <div className="lane-starting-row">
            <span
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{
                __html: getChickenName(chicken, true),
              }}
            />
            {isShowResult && (
              <>
                <span className="lane-span" />
                <span className="sec-text">
                  {duration.toFixed(2)}
                  s
                </span>
              </>
            )}
          </div>
          <div className="lane-middle-row">
            <Link
              className="lane-addr"
              dangerouslySetInnerHTML={{
                __html: breakText(
                  getUserName(lane.userWalletId, lane.userWallet?.username),
                  20,
                ),
              }}
              to={`/user-profile/${lane.userWalletId}`}
            />
          </div>
          <div className="lane-middle-row">
            {chicken.heritage}
            <span className="lane-span" />
            {chicken.perfection}
            %
          </div>
          <div className="lane-last-row">
            {chicken.talent}
            <span className="lane-span" />
            {chicken.stock}
          </div>
        </div>
        <div className="lane-img-div">
          <Link to={`/chicken-profile/${chicken?.id}`}>
            {' '}
            <ChickenImg src={lane.clothingImage || chicken.image} size="auto" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="race-details-wrapper">
      <div className="container">
        <div className="jewels-wrapper">
          <div className="test-jewel-div">
            <div className="text-jewel-text">
              {race?.name}
              {race?.scheduleAt && (
                <AddToCalendar
                  title={`Chicken Derby - ${race.name}`}
                  location={raceLink}
                  url={raceLink}
                  startTime={race.scheduleAt}
                  endTime={moment.utc(race.scheduleAt).add(10, 'minutes').toISOString()}
                  description={`Chicken Derby - ${race.name}`}
                />
              )}
            </div>
            {race?.raceScheduleTime && (
              <Countdown
                date={race.raceScheduleTime}
                renderer={(data) => raceTimer(data, 'CLOSES IN', 'SCHEDULED')}
              />
            )}
            {race?.raceStartTime && (
              <Countdown
                date={race.raceStartTime}
                renderer={(data) => raceTimer(data, 'STARTS IN', 'LIVE')}
              />
            )}
            {race?.status === 'finished' && <p className="text-jewel-date">{moment(race.startsAt).format('HH:mm MM/DD/YY')}</p>}
            <div className="jewels-button-div">
              <button className="go-back-btn" type="button" onClick={onGoBack}>
                Go Back
              </button>
              {race?.status === 'finished' && !isShowResult && (
                <button className="view-result-btn" type="button" onClick={() => setIsShowResults(true)}>
                  View Results
                </button>
              )}
            </div>
            {race?.status === 'finished' && (
              <a
                target="_blank"
                className="watch-btn"
                href={getGameViewerUrl(race?.id)}
                rel="noreferrer"
              >
                {t('WATCH_REPLAY')}
              </a>
            )}
            {race?.status === 'open' && (
              <button className="watch-btn" type="button" onClick={() => onEnter(race)}>
                Enter
              </button>
            )}
          </div>
          <div className="race-details-div">
            <div className="pecking-order-div">
              <PeckingComp title="Company" value={company?.name} />
              <PeckingComp title="Pecking Order" value={race?.peckingOrder} />
              <PeckingComp title="Distance" value={race?.distance} />
              <PeckingComp title="Terrain" value={race?.terrain?.name} />
              <PeckingComp title="Status" value={startCase(race?.status)} />
            </div>
            <div className="prize-pool-div">
              <PrizePoolComp
                title="Prize Pool"
                value={formatTokenAmount(race?.prizePool, coinRate, race?.coinType, currency)}
                img={currencyElement(currency)}
              />
              <PrizePoolComp
                title="Entry Fee"
                value={formatTokenAmount(race?.fee, coinRate, race?.coinType, currency)}
                img={currencyElement(currency)}
              />
              <PrizePoolComp
                title="Earnings"
                value={formatNumber(race?.totalBawks, '0,0.00a')}
                img={(
                  <div className="flex">
                    <img className="bawk-icon mr-2" src={IMAGES_URL.BAWK} alt="bawk" />
                  </div>
                )}
              />
              <PrizePoolComp
                title="Joined"
                value={race ? `${race.currentCapacity} / ${race.maxCapacity}` : ''}
                img={<ChickenIcon size={30} />}
              />
            </div>
          </div>
        </div>
        <div className="lane-wrapper">
          {assignedLanes.map((lane) => <LaneComp lane={lane} key={lane.chickenId} />)}
        </div>
      </div>
    </div>
  );
}

export default NewRaceDetails;
