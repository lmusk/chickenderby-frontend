import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useTranslation } from 'react-i18next';
import {
  Route, Routes, Navigate, useLocation, Link,
} from 'react-router-dom';
import { TradeActivities } from './activities';

import { ChickenMarkets } from './chickens';
import { TradeOffers } from './tradeOffers/index';

export function Markets() {
  const location = useLocation();

  const [pathname, setPathname] = useState('');

  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.MARKETPLACE' });

  useEffect(() => {
    setPathname(location.pathname);
  }, [location]);

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{t('MARKETS_TITLE')}</title>
      </Helmet>
      <div className="markets">
        <div className="markets-header">
          <div className="">
            <ul>
              <li className={`${pathname.includes('/chickens') ? 'active' : ''}`}>
                <Link to="./chickens">{t('CHICKENS')}</Link>
              </li>
              <li className={`${pathname.includes('/activity') ? 'active' : ''}`}>
                <Link to="./activity">{t('ACTIVITY')}</Link>
              </li>
              <li className={`${pathname.includes('/trade-offers') ? 'active' : ''}`}>
                <Link to="./trade-offers">{t('MY_TRADE_OFFERS')}</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="market-section">
          <Routes>
            <Route path="/chickens" element={<ChickenMarkets />} />
            <Route path="/activity" element={<TradeActivities />} />
            <Route path="/trade-offers/*" element={<TradeOffers />} />
            <Route
              path="/*"
              element={<Navigate to="./chickens" replace />}
            />
          </Routes>
        </div>
      </div>

    </>
  );
}
