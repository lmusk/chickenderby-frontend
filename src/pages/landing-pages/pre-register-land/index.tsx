import React, {
  useMemo, useEffect,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getPreRegisterLandStatsAction } from 'src/store/pre-register-land/action';
import { userWalletSelector } from 'src/store/userWallet/selector';
import { PreRegisterLandRequest } from '../pre-register-land-request';
import { PreRegisterLandSuccess } from '../pre-register-land-success';

export function PreRegisterLand() {
  const dispatch = useDispatch();

  const userWallet = useSelector(userWalletSelector);

  const lootboxCount = useMemo(() => userWallet?.preRegisterLandInfo?.lootboxCount || 0, [userWallet]);

  useEffect(() => {
    dispatch(getPreRegisterLandStatsAction());
  }, [dispatch]);

  return (
    <>
      {lootboxCount === 0 ? (
        <PreRegisterLandRequest />
      ) : (
        <PreRegisterLandSuccess />
      )}
    </>
  );
}

export default PreRegisterLand;
