import React, {
  useState, useCallback, useMemo,
} from 'react';
import { useSelector } from 'react-redux';
import * as _ from 'lodash';
import ContentLoader from 'react-content-loader';
import { Link } from 'react-router-dom';

import { normalizeNumber, truncateToDecimals } from 'src/utils/utils';
import { bawkStakingStatsSelector } from 'src/store/bawk-staking/selector';
import { useBawkStakingContext } from 'src/contexts/bawk-staking';
import { isLoggedInSelector } from 'src/store/userWallet/selector';

import coin from 'src/assets/images/presale/coin.png';
import prism from 'src/assets/images/presale/prism.png';
import editIcon from 'src/assets/images/bawk-staking/edit-icon.png';

import './styles.css';
import { BawkStakingType, BawkType } from 'src/models';

export function BawkStakingCompany({
  imageUrl,
  bawkStakingCompanyId,
}: {
  imageUrl: string,
  bawkStakingCompanyId: number,
}) {
  const isLoggedIn = useSelector(isLoggedInSelector);
  const bawkStakingStats = useSelector(bawkStakingStatsSelector);

  const [stakeAmount, setStakeAmount] = useState<string>('0');
  const [bawkStakingType, setBawkStakingType] = useState<BawkStakingType>(BawkStakingType.Stake);
  const row = useMemo(() => bawkStakingStats?.rows && bawkStakingStats.rows.find((r) => r.company?.id === bawkStakingCompanyId), [bawkStakingStats, bawkStakingCompanyId]);

  const { onSubmit } = useBawkStakingContext();

  const onMax = useCallback(() => {
    if (bawkStakingType === BawkStakingType.Stake) {
      setStakeAmount(`${truncateToDecimals(bawkStakingStats?.myEscrowBalance || 0, 6)}`);
    } else {
      setStakeAmount(`${truncateToDecimals(row?.myTotalEscrowedStakeAmount || 0, 6)}`);
    }
  }, [bawkStakingType, bawkStakingStats, row]);

  const onBawkStakingType = useCallback(() => {
    setBawkStakingType(bawkStakingType === BawkStakingType.Stake ? BawkStakingType.Unstake : BawkStakingType.Stake);
  }, [bawkStakingType]);

  const onUpdateStake = useCallback(() => {
    // truncate to 6 decimal points
    const stakeAmountNumber = truncateToDecimals(parseFloat(stakeAmount), 6);

    if (stakeAmountNumber && row) {
      onSubmit({
        epoch: bawkStakingStats.seasonNumber - 1,
        bawkStakingCompanyId: row.company.id,
        amount: stakeAmountNumber,
        type: bawkStakingType,
        bawkType: BawkType.Unclaimed,
      });
    }
  }, [stakeAmount, bawkStakingType, bawkStakingStats, row, onSubmit]);

  return (
    <div className="bawk-staking-company-container">
      <div className="company-container">
        <img className="company-logo" src={imageUrl} alt="company-logo" />

        <div className="company-title">
          {!row ? (
            <ContentLoader viewBox="0 0 138 29" width={138} gradientRatio={1.2} backgroundColor="#162431">
              <rect x="0" y="0" rx="3" ry="3" width="138" height="20" />
            </ContentLoader>
          ) : row?.company.name}
        </div>
        <div className="stakers">
          {!row ? (
            <ContentLoader viewBox="0 0 90 20" width={90} gradientRatio={1.2} backgroundColor="#162431">
              <rect x="0" y="0" rx="3" ry="3" width="90" height="20" />
            </ContentLoader>
          ) : `${row?.numberOfStakers || 0} Stakers`}
        </div>

        <div className="divider" />

        <div className="stats-value-container">
          {!row ? (
            <ContentLoader viewBox="0 0 158 20" width={158} gradientRatio={1.2} backgroundColor="#162431">
              <rect x="0" y="0" rx="3" ry="3" width="158" height="20" />
            </ContentLoader>
          ) : (
            <>
              <div className="stats-value">
                {normalizeNumber(row?.totalSeasonEarnings || 0)}
              </div>
              <img src={prism} alt="jewel" />
            </>
          )}
        </div>
        <div className="stats-label">
          Total Epoch Earnings
        </div>

        <div className="stats-value-container">
          <div className="stats-value">
            {!row ? (
              <ContentLoader viewBox="0 0 114 20" width={114} gradientRatio={1.2} backgroundColor="#162431">
                <rect x="0" y="0" rx="3" ry="3" width="114" height="20" />
              </ContentLoader>
            ) : (row?.majority?.amounts ? normalizeNumber(row.majority.amounts) : 'NA')}
          </div>
        </div>
        <div className="stats-label">
          Top Stake
        </div>

        <div className="stats-value-container">
          {!row ? (
            <ContentLoader viewBox="0 0 114 20" width={114} gradientRatio={1.2} backgroundColor="#162431">
              <rect x="0" y="0" rx="3" ry="3" width="114" height="20" />
            </ContentLoader>
          ) : (row?.majority?.username ? (
            <>
              <div className="stats-value">
                <Link to={`/user-profile/${row.majority.userWalletId}`}>{row.majority.username.substring(0, 12)}</Link>
              </div>
              <div className="stats-value">
                {`(${row.majority.percentage}%)`}
              </div>
            </>
          ) : (
            <div className="stats-value">
              NA
            </div>
          ))}
        </div>
        <div className="stats-label">
          Top Staker
        </div>

        <div className="stats-value-container">
          {!row ? (
            <ContentLoader viewBox="0 0 89 20" width={89} gradientRatio={1.2} backgroundColor="#162431">
              <rect x="0" y="0" rx="3" ry="3" width="89" height="20" />
            </ContentLoader>
          ) : (
            <>
              <div className="stats-value">
                {normalizeNumber(row?.totalStakeAmount || 0)}
              </div>
              <img src={coin} alt="bawk" />
            </>
          )}
        </div>
        <div className="stats-label">
          Total Stake
        </div>

        <div className="stats-value-container">
          <div className="stats-value">
            {!row ? (
              <ContentLoader viewBox="0 0 115 20" width={115} gradientRatio={1.2} backgroundColor="#162431">
                <rect x="0" y="0" rx="3" ry="3" width="115" height="20" />
              </ContentLoader>
            ) : (isLoggedIn ? `${row?.myStakePercentage || 0}%` : 'NA')}
          </div>
        </div>
        <div className="stats-label">
          Your Stake (%)
        </div>

        <div className="stats-value-container">
          {!row ? (
            <ContentLoader viewBox="0 0 159 20" width={159} gradientRatio={1.2} backgroundColor="#162431">
              <rect x="0" y="0" rx="3" ry="3" width="159" height="20" />
            </ContentLoader>
          ) : (
            <>
              <div className="stats-value">
                {isLoggedIn ? normalizeNumber(row?.mySeasonEarnings || 0) : 'NA'}
              </div>
              <img src={prism} alt="jewel" />
            </>
          )}
        </div>
        <div className="stats-label">
          Your Epoch Earnings
        </div>

        <div className="stats-value-container">
          {!row ? (
            <ContentLoader viewBox="0 0 85 20" width={85} gradientRatio={1.2} backgroundColor="#162431">
              <rect x="0" y="0" rx="3" ry="3" width="85" height="20" />
            </ContentLoader>
          ) : (
            <>
              <div className="stats-value">
                {isLoggedIn ? row?.myStakeAmount || 0 : 'NA'}
              </div>
              {isLoggedIn && (<img src={coin} alt="bawk" />)}
            </>
          )}
        </div>
        <div className="stats-label">
          Your Stake
        </div>

        <div className="stats-value-container">
          <div className="stats-label">
            Edit Your Stake
          </div>
        </div>

        <div className="edit-stake-container">
          <img className="edit-icon" src={editIcon} alt="edit" />
          <div className="input-container">
            <input
              type="number"
              value={stakeAmount}
              onChange={(event) => setStakeAmount(event.target.value)}
              disabled={!isLoggedIn}
            />
            <img src={coin} alt="bawk" />
          </div>
        </div>

        <div className="edit-stake-bottom-container">
          <button
            className={`stake-btn ${bawkStakingType}`}
            type="button"
            onClick={onBawkStakingType}
            disabled={!isLoggedIn}
          >
            {_.capitalize(bawkStakingType)}
          </button>
          <button
            className="stake-btn stake-max"
            type="button"
            onClick={() => onMax()}
            disabled={!isLoggedIn}
          >
            Max
          </button>
        </div>
      </div>

      <button
        className="update-stake-btn"
        type="button"
        disabled={Number(stakeAmount) <= 0 || !row || !isLoggedIn}
        onClick={() => onUpdateStake()}
      >
        Update Stake
      </button>
    </div>
  );
}
