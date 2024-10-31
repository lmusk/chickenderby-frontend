import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment-timezone';
import { Helmet } from 'react-helmet';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { toast } from 'react-toastify';

import { ExchangeActions } from 'src/store/common/action';
import { ViewChicken } from 'src/modals/viewChicken';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import { isMobile } from 'react-device-detect';
import * as utils from 'src/utils/utils';
import {
  gameResultSelector,
  isFetchingRaceSelector,
  totalRaceCountSelector,
} from 'src/store/races/selector';
import { userWalletSelector } from 'src/store/userWallet/selector';
import { exchangeRateSelector } from 'src/store/exchange/selector';

import { getGameResultsRequest } from 'src/store/races/reducer';
import { checkIsDeployingRequest } from 'src/store/races/action';
import { getLastTournamentRequest } from 'src/store/tournament/reducer';
import { IMAGES_URL } from 'src/constant/images';
import { getChickenName } from 'src/utils/chicken';
import { useTranslation } from 'react-i18next';

import { ChickenImg } from 'src/components/chickenImg';
import { Link } from 'react-router-dom';
import { useCurrency } from 'src/contexts/currency';
import { CopyIcon } from 'src/components/copy-icon';
import { useThemeContext } from 'src/contexts/theme';
import { EventsEnum, events } from 'src/events';
import { useRaceFilter } from 'src/contexts/raceFilter';
import ordinal from 'ordinal';
import { RaceBawkInfo } from 'src/components/race-bawk-info';
import { racingCompanies } from 'src/constant/companies';
import ReactTooltip from 'react-tooltip';
import { useMediaQuery } from 'react-responsive';
import { RaceCapacityProgress } from 'src/components/race-capacity-progress';
import { RaceLoading } from './race-loading';

function Results() {
  const dispatch = useDispatch();
  const showWatchButton = useMediaQuery({ minWidth: 1200 });
  const isFetching = useSelector(isFetchingRaceSelector);
  const races = useSelector(gameResultSelector);
  const totalRaceCount = useSelector(totalRaceCountSelector);

  const coinRate = useSelector(exchangeRateSelector);
  const userWallet = useSelector(userWalletSelector);
  const { currency, currencyElement } = useCurrency();
  const { themeColors } = useThemeContext();
  const { filters, onlyMyChickens } = useRaceFilter();

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [selectedChicken, setSelectedChicken] = useState<any>();
  const [openViewChicken, setOpenViewChicken] = useState(false);
  const [sort] = useState<any>();
  const jewelPrice = useMemo(() => coinRate?.jewel || 0, [coinRate]);

  const filter = useMemo(() => JSON.stringify({
    ...filters,
    peckingOrder: filters.po?.map((item) => item.value) || [],
    distance: filters.distance?.map((item) => item.value) || [],
    terrain: filters.terrain?.map((item) => item.value) || [],
    userWalletId: onlyMyChickens ? userWallet?.id : undefined,
    fee_min: filters.fee_min ? currency === 'USD' ? Number(filters?.fee_min) / jewelPrice : Number(filters?.fee_min) : undefined,
    fee_max: filters.fee_max ? currency === 'USD' ? Number(filters?.fee_max) / jewelPrice : Number(filters?.fee_max) : undefined,
    prize_min: filters.prize_min ? currency === 'USD' ? Number(filters?.prize_min) / jewelPrice : Number(filters?.prize_min) : undefined,
    prize_max: filters.prize_max ? currency === 'USD' ? Number(filters?.prize_max) / jewelPrice : Number(filters?.prize_max) : undefined,
  }), [filters, jewelPrice, currency, onlyMyChickens, userWallet]);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isFetching) return;

    if (totalRaceCount > races.length) {
      onFetchGameResults(page + 1);
    }
  }, isFetching);

  const onFetchGameResults = useCallback((pageNumber: number) => {
    setPage(pageNumber);

    dispatch(
      getGameResultsRequest({
        page: pageNumber,
        limit,
        filter,
        sort,
      }),
    );
  }, [dispatch, filter, limit, sort]);

  const onRefresh = useCallback(() => {
    onFetchGameResults(1);
    dispatch(checkIsDeployingRequest());
    dispatch(getLastTournamentRequest(null));
  }, [dispatch, onFetchGameResults]);

  const showTokenDetail = (chicken) => {
    setSelectedChicken(chicken);
    setOpenViewChicken(true);
  };

  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.RACES.RESULTS' });

  useEffect(() => {
    onFetchGameResults(1);
  }, [onFetchGameResults]);

  useEffect(() => {
    dispatch(ExchangeActions.getCoinRequest({}));
    dispatch(checkIsDeployingRequest());
  }, [dispatch]);

  useEffect(() => {
    events.on(EventsEnum.RefreshRaceList, onRefresh);

    return () => events.off(EventsEnum.RefreshRaceList, onRefresh);
  }, [onRefresh]);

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
                  <div className="race-info" style={{ width: 200 }}>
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
                    <div className="race-ends-at flex items-center">
                      <small>{moment(race.endsAt).format('HH:mm')}</small>
                      <div className="race-line-separator ml-2 mr-2" />
                      <small>{moment(race.endsAt).format('MM/DD/YY')}</small>
                    </div>
                  </div>
                  <div className="race-separator" />
                  <div className="race-info flex-1">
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
                      <span>
                        {utils.formatTokenAmount(race.fee, coinRate, race.coinType, currency)}
                      </span>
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
                        <a
                          href={utils.getGameViewerUrl(race.id)}
                          target={isMobile ? '_self' : '_blank'}
                          className="btn"
                          onClick={(e) => e.stopPropagation()}
                          rel="noreferrer"
                        >
                          {t('WATCH')}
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
                {!showWatchButton && (
                  <div className="enter-race-container">
                    <a
                      href={utils.getGameViewerUrl(race.id)}
                      target={isMobile ? '_self' : '_blank'}
                      className="btn"
                      onClick={(e) => e.stopPropagation()}
                      rel="noreferrer"
                    >
                      {t('WATCH')}
                    </a>
                  </div>
                )}
                {lanes.length > 0 && (
                  <div className="lane">
                    <table>
                      {lanes.map((lane) => {
                        const chicken = {
                          ...lane.chicken,
                          clothingImage: lane.clothingImage,
                          userWallet: lane.userWallet,
                          userWalletId: lane.userWalletId,
                        };

                        return (
                          <tr
                            key={lane.id}
                            onClick={() => {
                              showTokenDetail(chicken);
                            }}
                          >
                            <td>
                              <div className="flex items-center name">
                                <div className="mr-3">{ordinal(lane.position)}</div>
                                <ChickenImg src={chicken.clothingImage || chicken.image} size={45} />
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
                            <td>
                              <div className="label">Winnings</div>
                              <div>
                                {lane?.raceEarnings
                                  ? `${utils.formatJewels(
                                    lane?.raceEarnings,
                                    coinRate,
                                    currency,
                                  )} `
                                  : '-'}
                                {lane?.raceEarnings > 0 && currencyElement(currency, 14)}
                              </div>
                            </td>
                            <td>
                              <div className="label">Rewards</div>
                              <div>
                                {race?.bawks
                                  ? utils.formatNumber(race?.bawks, '0,0.00a')
                                  : '-'}
                                <img className="currency-icon" src={IMAGES_URL.BAWK} alt="prism" />
                              </div>
                            </td>
                            <td>
                              <div className="label">Heritage</div>
                              <div>{lane.chicken?.heritage}</div>
                            </td>
                            <td>
                              <div className="label">Talent</div>
                              <div>{lane.chicken?.talent}</div>
                            </td>
                            <td>
                              <div className="label">Perfection</div>
                              <div>{`${lane.chicken?.perfection}%`}</div>
                            </td>
                            <td>
                              <div className="label">History</div>
                              <div>{`${lane.chicken?.firsts || 0}/${lane.chicken?.seconds || 0}/${lane.chicken?.thirds || 0}`}</div>
                            </td>
                            <td>
                              <div className="label">Races</div>
                              <div>{lane.chicken?.races}</div>
                            </td>
                          </tr>
                        );
                      })}
                    </table>
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <RaceLoading count={isFetching ? Math.min(!totalRaceCount ? 3 : totalRaceCount - races.length, 3) : 0} />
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

export default Results;
