import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
// import { Home } from 'src/pages/landing-pages/home';
import { Lands } from 'src/pages/lands/lands';
import { Marketplace } from 'src/pages/marketplace';
import { Clothings } from 'src/pages/clothings';
import { Coops } from 'src/pages/coops';
import { Races } from 'src/pages/new-races';
import { Tournament } from 'src/pages/tournament';
// import { useSelector } from 'react-redux';
// import { isLoggedInSelector, userWalletSelector } from 'src/store/userWallet/selector';
import { ConfirmTermsOfServiceModal } from 'src/modals/confirmTermsOfService';
import { Season } from 'src/pages/season';
import { Fusion } from 'src/pages/fusion';
import { SerumMint } from 'src/pages/serumMint';
import { PresaleDashboard } from 'src/pages/presale-dashboard';
import PresaleDashboardValidate from 'src/pages/presale-dashboard-validate';
import NewRaceDetails from 'src/pages/race-details';
import UserProfile from 'src/pages/user-profile';
import MarketPlaceBreeding from 'src/pages/market-place-breeding';
import ChickenProfile from 'src/pages/chicken-profile';
import BawkStaking from 'src/pages/bawk-staking';

function MainRoute() {
  const [showTermsConfirm] = useState(false);
  // const isLoggedIn = useSelector(isLoggedInSelector);
  // const userWallet = useSelector(userWalletSelector);

  /*
  useEffect(() => {
    if (isLoggedIn && !isEmpty(userWallet) && !userWallet.confirmedTosAt) {
      setShowTermsConfirm(true);
    } else {
      setShowTermsConfirm(false);
    }
  }, [isLoggedIn, userWallet]);
  */

  return (
    <>
      <Routes>
        <Route path="/races/*" element={<Races />} />
        <Route path="/season/:id" element={<Season />} />
        <Route path="/coops" element={<Coops />} />
        <Route path="/fusion/*" element={<Fusion />} />
        <Route path="/serum-mint" element={<SerumMint />} />
        <Route path="/tournament/*" element={<Tournament />} />
        <Route path="/lands" element={<Lands />} />
        <Route path="/wearables" element={<Clothings />} />
        <Route path="/marketplace/*" element={<Marketplace />} />
        <Route path="/presale-dashboard/*" element={<PresaleDashboard />} />
        <Route path="/presale-dashboard-validate/*" element={<PresaleDashboardValidate />} />
        <Route path="/crc" element={<BawkStaking />} />
        <Route path="/race-detail/:id" element={<NewRaceDetails />} />
        <Route path="/user-profile/*" element={<UserProfile />} />
        <Route path="/user-profile/:userWalletId/*" element={<UserProfile />} />
        <Route path="/market-place-breeding" element={<MarketPlaceBreeding />} />
        <Route path="/chicken-profile/:chickenId/*" element={<ChickenProfile />} />
      </Routes>
      {showTermsConfirm && <ConfirmTermsOfServiceModal />}
    </>
  );
}

export default MainRoute;
