import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import moment from 'moment-timezone';

import './styles.css';
import { IMAGES_URL } from 'src/constant/images';
import { getChickenName } from 'src/utils/chicken';
import { ChickenImg } from 'src/components/chickenImg';
import {
  chickenContractStatsSelector,
  chickensCountSelector,
  chickensReachedSelector,
  chickensSelector,
  isChickensLoadingSelector,
} from 'src/store/chicken/selector';
import { getChickenContractStatsRequest, getChickensRequest } from 'src/store/chicken/reducer';
import { isLoggedInSelector, userWalletSelector } from 'src/store/userWallet/selector';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import { ChickenStakingStatus, IChickenStakingEvent } from 'src/models';
import { chickenStakingContractService } from 'src/services/contracts';
import { events, EventsEnum } from 'src/events';
import { formatNumber, normalizeNumber } from 'src/utils/utils';
import { LoadingModal } from 'src/modals/loadingModal';
import { WalletActions } from 'src/store/common/action';
import { chickenStakingLiveSeasonSelector } from 'src/store/chicken-staking/selector';
import { getLiveChickenStakingSeasonRequest } from 'src/store/chicken-staking/reducer';
import { useMediaQuery } from 'react-responsive';

function ChickenMessage(props: { message: string }) {
  return (
    <div className="chicken-message-container">
      {props.message}
    </div>
  );
}

export function ChickenStakingHome() {
  const dispatch = useDispatch();
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const isLoggedIn = useSelector(isLoggedInSelector);
  const chickenStats = useSelector(chickenContractStatsSelector);
  const myUserWallet = useSelector(userWalletSelector);
  const isLoadingChickens = useSelector(isChickensLoadingSelector);
  const chickens = useSelector(chickensSelector);
  const chickensCount = useSelector(chickensCountSelector);
  const isReached = useSelector(chickensReachedSelector);
  const liveSeason = useSelector(chickenStakingLiveSeasonSelector);

  const [staked, setStaked] = useState(true);
  const [selectedChickenIds, setSelectedChickenIds] = useState<number[]>([]);
  const [isSelectAll, setIsSelectAll] = useState(true);
  const [page, setPage] = useState(1);
  const [limit] = useState(8);
  const [earnedBawks, setEarnedBawks] = useState(0);
  const [claimableBawks, setClaimableBawks] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const stakedChickens = useMemo(() => chickenStats?.stakedChickens || 0, [chickenStats]);
  const unstakedChickens = useMemo(() => chickenStats?.unstakedChickens || 0, [chickenStats]);

  const loadingTitle = useMemo(() => {
    if (isLoading) {
      return 'Please confirm the transaction\n in MetaMask';
    }

    return '';
  }, [isLoading]);

  const loadingDescription = useMemo(() => {
    if (isLoading) {
      return 'To complete your transaction click Confirm\n in the MetaMask window';
    }

    return '';
  }, [isLoading]);

  const loadingTip = useMemo(() => {
    if (isLoading) {
      return 'Tip: If MetaMask does not appear automatically,\n click on the MetaMask icon in your browser notification toolbar';
    }

    return '';
  }, [isLoading]);

  const chickenStakingSeasonTitle = useMemo(() => {
    if (!liveSeason) {
      return 'Epoch Closed';
    }

    return `Epoch ${liveSeason.epoch + 1} Closes on ${moment(liveSeason.endsAt).format('DD MMM, YYYY, HH:mm')}`;
  }, [liveSeason]);

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isLoadingChickens || isReached) return;
    onFetchChickens(page + 1);
  }, isLoadingChickens);

  const onFetchChickens = useCallback(
    (pageNumber: number) => {
      if (!myUserWallet?.id || !isLoggedIn) {
        return;
      }

      setPage(pageNumber);

      dispatch(
        getChickensRequest({
          page: pageNumber,
          limit,
          filter: JSON.stringify({
            userWalletId: myUserWallet.id,
            stakingStatus: staked ? ChickenStakingStatus.Staked : ChickenStakingStatus.Unstaked,
          }),
        }),
      );
    },
    [dispatch, limit, myUserWallet, staked, isLoggedIn],
  );

  const getEarnedBawks = useCallback(async () => {
    if (!myUserWallet?.id) {
      return;
    }

    const bawks = await chickenStakingContractService.getEarnedBawks(myUserWallet.id);
    setEarnedBawks(bawks);
  }, [myUserWallet, setEarnedBawks]);

  const getClaimableBawks = useCallback(async () => {
    if (!myUserWallet?.id) {
      return null;
    }

    const bawks = await chickenStakingContractService.calculateRewards(myUserWallet.id);
    setClaimableBawks(bawks);

    return bawks;
  }, [myUserWallet]);

  const transactionMined = useCallback((eventData: IChickenStakingEvent) => {
    if (eventData.stakingStatus === ChickenStakingStatus.Claimed) {
      toast.success('Successfully claimed bawks for your staked chickens!');
    } else {
      toast.success(`Successfully ${eventData.stakingStatus} ${eventData.chickenIds?.length} chickens!`);

      setSelectedChickenIds([]);
      dispatch(getChickenContractStatsRequest());
      onFetchChickens(1);
    }

    getEarnedBawks();
    getClaimableBawks();

    if (myUserWallet?.id) {
      dispatch(WalletActions.loadBalancesAction(myUserWallet?.id));
    }
  }, [myUserWallet, dispatch, onFetchChickens, getEarnedBawks, getClaimableBawks]);

  useEffect(() => {
    dispatch(getLiveChickenStakingSeasonRequest());
  }, [dispatch]);

  useEffect(() => {
    dispatch(getChickenContractStatsRequest());
  }, [isLoggedIn, dispatch]);

  useEffect(() => {
    getEarnedBawks();
  }, [getEarnedBawks]);

  useEffect(() => {
    onFetchChickens(1);
    getClaimableBawks();
  }, [onFetchChickens, getClaimableBawks]);

  useEffect(() => {
    events.on(EventsEnum.ChickenStakingTransactionMined, transactionMined);

    return () => {
      events.off(EventsEnum.ChickenStakingTransactionMined, transactionMined);
    };
  }, [transactionMined]);

  const onStaked = useCallback((isStaked: boolean) => {
    if (staked === isStaked) {
      return;
    }

    setStaked(isStaked);
    setSelectedChickenIds([]);
    setIsSelectAll(true);
  }, [staked, setStaked, setSelectedChickenIds, setIsSelectAll]);

  const onChicken = useCallback((chicken: any) => {
    const index = selectedChickenIds.findIndex((chickenId) => chickenId === chicken.id);
    if (index > -1) {
      setSelectedChickenIds(selectedChickenIds.filter((chickenId) => chickenId !== chicken.id));
    } else {
      setSelectedChickenIds([
        ...selectedChickenIds,
        chicken.id,
      ]);
    }
  }, [selectedChickenIds, setSelectedChickenIds]);

  const toggleSelectAll = useCallback(() => {
    if (!chickens.length) {
      return;
    }

    if (isSelectAll) {
      setSelectedChickenIds(chickens.map((chicken) => chicken.id));
    } else {
      setSelectedChickenIds([]);
    }

    setIsSelectAll(!isSelectAll);
  }, [isSelectAll, chickens, setSelectedChickenIds, setIsSelectAll]);

  const stakeChicken = useCallback(async (isStaking: boolean) => {
    if (!isLoggedIn || !myUserWallet?.id || !selectedChickenIds.length) {
      return;
    }

    setIsLoading(true);

    try {
      if (isStaking) {
        await chickenStakingContractService.stakeChickens(myUserWallet.id, selectedChickenIds);
      } else {
        await chickenStakingContractService.unstakeChickens(myUserWallet.id, selectedChickenIds);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [isLoggedIn, myUserWallet, selectedChickenIds, setIsLoading]);

  const onClaim = useCallback(async () => {
    if (!isLoggedIn || !myUserWallet?.id) {
      return;
    }

    const bawks = await getClaimableBawks();
    if (!bawks) {
      toast.warn('You have no BAWK available to claim');

      return;
    }

    setIsLoading(true);

    try {
      await chickenStakingContractService.updateEscrowRewardEntry(myUserWallet.id);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [isLoggedIn, myUserWallet, setIsLoading, getClaimableBawks]);

  return (
    <div className="chicken-staking-guide container">
      {isMobile ? (
        <div className="chicken-staking-big-title">
          Chicken Staking is available on desktop only.
        </div>
      ) : (
        <>
          <img className="logo" src={IMAGES_URL.CHICKEN_STAKING.STAKING_LOGO} alt="logo" />

          <div className="chicken-staking-big-title">
            {chickenStakingSeasonTitle}
          </div>
          <div className="stats-container">
            {
              chickenStats?.totalOwners && (
                <div className="d-flex justify-center">
                  <div className="stats-label">
                    Owners:&nbsp;
                  </div>
                  <div className="stats-value">
                    {formatNumber(chickenStats.totalOwners, '0,0')}
                  </div>
                </div>
              )
            }

            {
              chickenStats?.totalSupply && (
                <div className="d-flex justify-center">
                  <div className="stats-label">
                    Total Staked Supply:&nbsp;
                  </div>
                  <div className="stats-value">
                    {`${formatNumber(chickenStats.totalStaked, '0,0')} / ${formatNumber(chickenStats.totalSupply, '0,0')}`}
                  </div>
                </div>
              )
            }

            {
              isLoggedIn && (
                <>
                  <div className="d-flex justify-center">
                    <div className="stats-label">
                      Claimed $BAWK:&nbsp;
                    </div>
                    <div className="stats-value">
                      <img src={IMAGES_URL.BAWK} alt="bawk" />
                      {normalizeNumber(earnedBawks, 2)}
                    </div>
                  </div>

                  <div className="d-flex justify-center">
                    <div className="stats-label">
                      Claimable $BAWK:&nbsp;
                    </div>
                    <div className="stats-value">
                      <img src={IMAGES_URL.BAWK} alt="bawk" />
                      {normalizeNumber(claimableBawks, 2)}
                    </div>
                  </div>
                </>
              )
            }
          </div>

          <div className="stake-switch d-flex justify-center">
            <div className={`selected-box ${!staked && 'right'}`} />
            <div
              className={`switch-item ${staked ? 'selected' : ''}`}
              onClick={() => onStaked(true)}
            >
              {`Staked (${formatNumber(stakedChickens, '0,0')})`}
            </div>
            <div
              className={`switch-item ${!staked ? 'selected' : ''}`}
              onClick={() => onStaked(false)}
            >
              {`Unstaked (${formatNumber(unstakedChickens, '0,0')})`}
            </div>
          </div>

          <div className="select-group d-flex items-center">
            <div
              className={`select-btn ${!chickens.length && 'disabled'}`}
              onClick={() => toggleSelectAll()}
            >
              {isSelectAll ? 'Select all' : 'Unselect all'}
            </div>

            <div className="v-divider" />

            <div
              className={`select-btn ${!selectedChickenIds.length && 'disabled'}`}
              onClick={() => stakeChicken(!staked)}
            >
              {staked ? 'Unstake' : 'Stake'}
            </div>

            <div
              className="select-btn"
              onClick={() => onClaim()}
            >
              Claim
            </div>

            {
              selectedChickenIds.length > 0 && (
                <div className="selected-count">
                  {`Selected ${selectedChickenIds.length}`}
                </div>
              )
            }
          </div>
          <div className="race-card-wrapper">
            {chickens.map((val) => (
              <div
                className="racecard-wrapper"
                key={val.id}
                onClick={() => onChicken(val)}
              >
                <div className="race-card-img-div">
                  <ChickenImg src={val.clothingImage || val.image} size="auto" />
                </div>
                <div className="card-details-div">
                  <p
                    className="card-headdr"
                    dangerouslySetInnerHTML={{
                      __html: getChickenName(val, true),
                    }}
                  />
                </div>

                {selectedChickenIds.find((chickenId) => chickenId === val.id) && (
                  <img className="check-round" src={IMAGES_URL.CHECK_ROUND} alt="check" />
                )}
              </div>
            ))}

            <div ref={lastElementRef} />
          </div>
          {
            isLoggedIn && !isLoadingChickens && chickensCount === 0
            && (
              <ChickenMessage
                message={`No ${staked ? 'Staked' : 'Unstaked'} Chickens`}
              />
            )
          }

          <LoadingModal
            open={isLoading}
            title={loadingTitle}
            description={loadingDescription}
            tip={loadingTip}
          />
        </>
      )}
    </div>
  );
}
