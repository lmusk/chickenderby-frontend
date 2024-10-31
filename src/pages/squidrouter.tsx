import React, { useMemo } from 'react';
import * as queryString from 'query-string';

export function SquidRouter() {
  const config = useMemo(() => ({
    integratorId: 'ChickenDerby-swap-widget',
    companyName: 'Chicken Derby',
    style: {
      neutralContent: '#2b2b2b',
      baseContent: '#070002',
      base100: '#ffffff',
      base200: '#fafafa',
      base300: '#e8e8e8',
      error: '#ED6A5E',
      warning: '#FFB155',
      success: '#2EAEB0',
      primary: '#449EFF',
      secondary: '#449EFF',
      secondaryContent: '#F7F6FB',
      neutral: '#FFFFFF',
      roundedBtn: '26px',
      roundedCornerBtn: '999px',
      roundedBox: '1rem',
      roundedDropDown: '20rem',
    },
    initialFromChainId: 1,
    initialToChainId: 137,
    defaultTokens: [{
      address: '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE',
      chainId: 1,
    }, {
      address: '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619',
      chainId: 137,
    }],
    slippage: 1.5,
    infiniteApproval: false,
    enableExpress: true,
    apiUrl: 'https://api.squidrouter.com',
    titles: {
      swap: 'Bridge',
      settings: 'Settings',
      wallets: 'Wallets',
      tokens: 'Select Token',
      chains: 'Select Chain',
      history: 'History',
      transaction: 'Transaction',
      allTokens: 'Select Token',
      destination: 'Destination address',
    },
    priceImpactWarnings: {
      warning: 3,
      critical: 5,
    },
    showOnRampLink: true,
  }), []);
  const configString = useMemo(() => queryString.stringify({ config: JSON.stringify(config) }), [config]);

  return (
    <div className="flex-1 flex items-center justify-center w-full">
      <iframe
        title="squid_widget"
        id="squid_widget"
        width={440}
        height={684}
        src={`https://widget.squidrouter.com/iframe?${configString}`}
      />
    </div>
  );
}

export default SquidRouter;
