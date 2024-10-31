import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useTranslation } from 'react-i18next';
import {
  Link, Route, Routes, Navigate, useLocation,
} from 'react-router-dom';
import { MadeOffers } from './madeOffers';
import { ReceivedOffers } from './receivedOffers';

export function TradeOffers() {
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.MARKETPLACE' });
  const location = useLocation();
  const [pathname, setPathname] = useState(`${location.pathname}/received`);

  useEffect(() => {
    setPathname(location.pathname);
  }, [location]);

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{t('TRADE_OFFERS_TITLE')}</title>
      </Helmet>
      <div className="trade-section">
        <div className="container">
          <div className="table-box table-box-trade">
            <ul>
              <li className={`nav-item ${pathname.includes('/received') ? 'active' : ''}`}>
                <Link to="./received">{t('RECEIVED_OFFERS')}</Link>
              </li>
              <li className={`nav-item ${pathname.includes('/made') ? 'active' : ''}`}>
                <Link to="./made">{t('MADE_OFFERS')}</Link>
              </li>
            </ul>
            <Routes>
              <Route path="/received" element={<ReceivedOffers />} />
              <Route path="/made" element={<MadeOffers />} />
              <Route
                path="/*"
                element={<Navigate to="./received" replace />}
              />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
}
