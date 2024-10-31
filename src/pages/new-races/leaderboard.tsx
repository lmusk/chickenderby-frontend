import React, { useEffect, useMemo } from 'react';
import ContentLoader from 'react-content-loader';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ChickenImg } from 'src/components';
import { IMAGES_URL } from 'src/constant/images';
import { exchangeRateSelector } from 'src/store/exchange/selector';
import { getLeaderboardRequest } from 'src/store/races/reducer';
import { isFetchingRaceSelector, leaderboardSelector } from 'src/store/races/selector';
import { getChickenName } from 'src/utils/chicken';
import { formatNumber, getUserName } from 'src/utils/utils';

export function Leaderboard() {
  const dispatch = useDispatch();
  const leaderboard = useSelector(leaderboardSelector);
  const coinRate = useSelector(exchangeRateSelector);
  const isLoading = useSelector(isFetchingRaceSelector);

  const season = useMemo(() => leaderboard?.season || 0, [leaderboard]);
  const yesterdayTopChickens = useMemo(() => leaderboard?.yesterdayTopChickens || [], [leaderboard]);
  const yesterdayTopUserWallets = useMemo(() => leaderboard?.yesterdayTopUserWallets || [], [leaderboard]);
  const seasonTopChickens = useMemo(() => leaderboard?.seasonTopChickens || [], [leaderboard]);
  const seasonTopUserWallets = useMemo(() => leaderboard?.seasonTopUserWallets || [], [leaderboard]);

  useEffect(() => {
    dispatch(getLeaderboardRequest());
  }, [dispatch]);

  return (
    <div className="leaderboard">
      <div className="row">
        <div className="col-12 col-md-6">
          <LeaderboardTable title="Yesterday Top Chickens" data={yesterdayTopChickens} rate={coinRate?.jewel || 0} isLoading={isLoading} />
        </div>
        <div className="col-12 col-md-6">
          <LeaderboardTable title="Yesterday Top Coops" data={yesterdayTopUserWallets} rate={coinRate?.jewel || 0} isLoading={isLoading} />
        </div>
        <div className="col-12 col-md-6">
          <LeaderboardTable title={`Epoch ${season} Top Chickens`} data={seasonTopChickens} rate={coinRate?.jewel || 0} isLoading={isLoading} />
        </div>
        <div className="col-12 col-md-6">
          <LeaderboardTable title={`Epoch ${season} Top Coops`} data={seasonTopUserWallets} rate={coinRate?.jewel || 0} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}

function LeaderboardTable({
  title, data, rate, isLoading,
}: { title: string, data: any[], rate: number, isLoading: boolean }) {
  return (
    <div className="leaderboard-table">
      {isLoading ? (
        <ContentLoader style={{ width: 250 }} viewBox="0 0 250 20" gradientRatio={1.2} backgroundColor="#162431">
          <rect x="0" y="0" rx="3" ry="3" width="250" height="20" />
        </ContentLoader>
      ) : <h3>{title}</h3>}
      <div className="leaderboard-table-wrap">
        <table>
          {data.map((row, index) => (
            <tr key={`${row.chickenId}-${row.userWalletId}`} className="leaderboard-row">
              <td>
                <div className="label">
                  Rank
                </div>
                <div className="value">
                  {index + 1}
                </div>
              </td>
              <td className="profile-row">
                {row.chicken && <ChickenImg src={row.chicken.clothingImage || row.chicken.image} size={55} />}
                <div className="profile-name">
                  {row.chicken && <Link to={`/chicken-profile/${row.chickenId}`}>{getChickenName(row.chicken)}</Link>}
                  {row.userWallet && <Link to={`/user-profile/${row.userWalletId}`}>{getUserName(row.userWalletId, row.userWallet?.username)}</Link>}
                </div>
              </td>
              <td>
                <div className="label">
                  Earnings
                </div>
                <div className="value">
                  {formatNumber(row.totalEarnings, '0,0.00a')}
                  <img src={IMAGES_URL.JEWELS} alt="" />
                </div>
                <div className="label">
                  {`($${formatNumber(rate * row.totalEarnings, '0,0.00a')})`}
                </div>
              </td>
            </tr>
          ))}
        </table>
      </div>

      {isLoading && (
        <>
          <LeaderboardLoading />
          <LeaderboardLoading />
          <LeaderboardLoading />
        </>
      )}
      {!isLoading && data.length === 0 && (
        <div className="no-data">
          Not Available Data
        </div>
      )}
    </div>
  );
}

function LeaderboardLoading() {
  return (
    <div className="loaderboard-loading">
      <ContentLoader viewBox="0 0 640 110" gradientRatio={1.2} backgroundColor="#162431">
        <rect x="30" y="35" rx="3" ry="3" width="35" height="15" />
        <rect x="30" y="55" rx="3" ry="3" width="35" height="20" />
        <rect x="110" y="35" rx="3" ry="3" width="200" height="20" />
        <rect x="110" y="60" rx="3" ry="3" width="150" height="15" />
        <rect x="570" y="25" rx="3" ry="3" width="50" height="10" />
        <rect x="530" y="40" rx="3" ry="3" width="90" height="20" />
        <rect x="560" y="70" rx="3" ry="3" width="60" height="10" />
      </ContentLoader>
    </div>
  );
}
