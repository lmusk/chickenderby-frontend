import React, { useEffect, useMemo } from 'react';
import TransakSDK from '@transak/transak-sdk';
import { useSelector } from 'react-redux';
import { isLoggedInSelector, userWalletIdSelector } from 'src/store/userWallet/selector';
import { useWalletContext } from 'src/contexts/walletProvider';
import { TRANSAK_API_KEY } from 'src/utils/config';

export function Transak() {
  const userWalletId = useSelector(userWalletIdSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const { onLogin } = useWalletContext();

  const transak = useMemo(() => new TransakSDK({
    apiKey: TRANSAK_API_KEY,
    environment: 'PRODUCTION',
    widgetHeight: '625px',
    widgetWidth: '450px',
    defaultNetwork: 'polygon',
    defaultCryptoCurrency: 'WETH',
    walletAddress: userWalletId || '',
  }), [userWalletId]);

  const onOpenTransak = () => {
    if (!isLoggedIn) {
      onLogin();
    } else {
      transak.init();
    }
  };
  useEffect(() => {
    // To get all the events
    transak.on(transak.ALL_EVENTS, (data) => {
      //
    });

    // This will trigger when the user closed the widget
    transak.on(transak.EVENTS.TRANSAK_WIDGET_CLOSE, (orderData) => {
      transak.close();
    });

    // This will trigger when the user marks payment is made
    transak.on(transak.EVENTS.TRANSAK_ORDER_SUCCESSFUL, (orderData) => {
      transak.close();
    });
  }, [transak]);

  return (
    <div className="buy-eth-btn" onClick={() => onOpenTransak()}>
      Buy ETH
    </div>
  );
}
