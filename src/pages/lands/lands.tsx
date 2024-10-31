import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet';
import {
  isLoggedInSelector,
} from 'src/store/userWallet/selector';
import { landsSelector } from 'src/store/land/selector';
import { getLandsRequest } from 'src/store/land/reducer';
import { useTranslation } from 'react-i18next';

export function Lands() {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector(isLoggedInSelector);

  const lands = useSelector(landsSelector);
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.MY_LANDS' });

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(getLandsRequest());
    }
  }, [isLoggedIn, dispatch]);

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{t('TITLE')}</title>
      </Helmet>
      <div className="my-chickens">
        <div className="container">
          <div className="text-center">
            <h4 className="text-center">
              {t('YOU_HAVE', { count: lands?.length })}
              {lands?.length > 1 ? 's' : ''}
            </h4>
          </div>
          <div className="row mt-4 gy-3">
            {lands.map((val) => (
              <div className="col-lg-3 col-md-4 col-sm-6" key={val.id}>
                <div className="coop-box">
                  <img src={val.image} alt="" />
                  <h3>
                    {t('LAND')}
                    {' '}
                    {val.id}

                  </h3>
                  <ul>
                    <li>
                      <span>{val?.territory}</span>
                    </li>
                    <li>
                      <span>{val?.borough}</span>
                    </li>
                    <li>
                      <span>
                        {t('PLOTS')}
                        {': '}
                        {val?.farmingPlots}
                      </span>
                    </li>
                    {val?.feature && (
                      <li>
                        <span>
                          {val?.feature}
                        </span>
                      </li>
                    )}
                    {val?.building && (
                      <li>
                        <span>
                          {val?.building}
                        </span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
