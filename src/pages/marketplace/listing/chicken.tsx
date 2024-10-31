import React, {
  useEffect, useMemo, useRef, useState,
} from 'react';
import { Formik, FormikProps } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { IMAGES_URL } from 'src/constant/images';
import 'src/assets/css/listing.css';

import { getChickenRequest } from 'src/store/chicken/reducer';
import { chickenSelector } from 'src/store/chicken/selector';
import { userWalletSelector } from 'src/store/userWallet/selector';
import { ChickenImg } from 'src/components/chickenImg';
import { Select } from 'src/components/select';
import { formatCurrency } from 'src/utils/utils';
import { exchangeRateSelector } from 'src/store/exchange/selector';
import { useValidation } from 'src/contexts/validation';
import { MarketplaceTradeType, tradeTypes } from 'src/constant';
import { useMarketplaceContext } from 'src/contexts/marketplace';
import { CHICKEN_CONTRACT } from 'src/abis';
import { MarketItem } from 'src/models';
import { isCheckingMarketplaceAssignmentSelector } from 'src/store/marketplace/selector';

type QuizParams = {
  chickenId: string;
};
export function ChickenListing() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { chickenId } = useParams<QuizParams>();
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.MARKETPLACE' });
  const { onCreateMarketItem, onEditMarketItem, onCancelMarketItem } = useMarketplaceContext();
  const chicken = useSelector(chickenSelector);
  const userWallet = useSelector(userWalletSelector);
  const coinRate = useSelector(exchangeRateSelector);
  const isChecking = useSelector(isCheckingMarketplaceAssignmentSelector);

  const [submitType, setSubmitType] = useState<'create' | 'update' | 'cancel'>('create');
  const [tradeType, setTradeType] = useState<MarketplaceTradeType>(MarketplaceTradeType.NoTrade);
  const isOwner = useMemo(() => userWallet?.id?.toLowerCase() === chicken?.userWalletId?.toLowerCase(), [userWallet, chicken]);
  const hasMarketItem = useMemo(() => chicken?.lastActiveMarketItem, [chicken]);

  const { listSchema, listOffersOnlySchema } = useValidation();
  const formikRef = useRef<FormikProps<MarketItem>>();

  // const onChangeTradeType = (type: MarketplaceTradeType) => {
  //   if (formikRef.current.values.tradeType === type) {
  //     formikRef.current.setFieldValue('tradeType', MarketplaceTradeType.NoTrade);
  //   } else {
  //     formikRef.current.setFieldValue('tradeType', type);
  //   }
  // };

  const onChangeEthPrice = (e) => {
    const price = e.target.value ? Number(e.target.value) : 0;
    const usdPrice = (price * coinRate.eth).toFixed(2);

    const decimalLength = price.toString().split('.')[1]?.length || 0;

    if (decimalLength > 6) {
      return;
    }

    formikRef.current.setFieldValue('usdPrice', usdPrice);
    formikRef.current.setFieldValue('price', e.target.value);
  };

  const onChangeUsdPrice = (e) => {
    const usdPrice = e.target.value ? Number(e.target.value) : 0;
    const price = Number((usdPrice / coinRate.eth).toFixed(6));

    formikRef.current.setFieldValue('usdPrice', e.target.value);
    formikRef.current.setFieldValue('price', price);
  };

  const onChangeMinPrice = (e) => {
    const price = e.target.value ? Number(e.target.value) : 0;

    const decimalLength = price.toString().split('.')[1]?.length || 0;

    if (decimalLength > 6) {
      return;
    }

    formikRef.current.setFieldValue('minimum', e.target.value);
  };

  const onChangeListType = (value: MarketplaceTradeType) => {
    formikRef.current.setErrors({});
    formikRef.current.setFieldValue('tradeType', value);

    if (value === MarketplaceTradeType.OfferOnly) {
      formikRef.current.setFieldValue('price', '');
      formikRef.current.setFieldValue('usdPrice', '');
    } else if (value === MarketplaceTradeType.NoTrade) {
      formikRef.current.setFieldValue('minimum', '');
    }

    setTradeType(value);
  };

  const onList = () => {
    setSubmitType('create');
    formikRef.current.submitForm();
  };

  const onUnList = () => {
    setSubmitType('cancel');
    formikRef.current.submitForm();
  };

  const onEditList = () => {
    setSubmitType('update');
    formikRef.current.submitForm();
  };

  const onSubmit = (values) => {
    if (submitType === 'create') {
      return onCreateMarketItem({
        tokenId: chicken.id,
        nftContract: CHICKEN_CONTRACT.address,
        tradeType: values.tradeType,
        price: values.tradeType === MarketplaceTradeType.OfferOnly ? 0 : Number(values.price),
        minimum: values.tradeType === MarketplaceTradeType.NoTrade ? 0 : values.minimum ? Number(values.minimum) : 0,
      });
    }

    if (submitType === 'update') {
      return onEditMarketItem({
        marketItemId: values.marketItemId,
        tokenId: values.tokenId,
        nftContract: values.nftContract,
        tradeType: values.tradeType,
        price: values.tradeType === MarketplaceTradeType.OfferOnly ? 0 : Number(values.price),
        minimum: values.tradeType === MarketplaceTradeType.NoTrade ? 0 : values.minimum ? Number(values.minimum) : 0,
      });
    }

    return onCancelMarketItem({
      marketItemId: values.marketItemId,
      tokenId: values.tokenId,
      nftContract: values.nftContract,
      price: Number(values.price),
      tradeType: values.tradeType,
      minimum: values.minimum ? Number(values.minimum) : 0,
    });
  };

  useEffect(() => {
    if (chickenId && !isChecking) {
      dispatch(getChickenRequest({ chickenId }));
    }
  }, [dispatch, chickenId, isChecking]);

  useEffect(() => {
    if (chicken && !isOwner) {
      navigate(`/chicken-profile/${chicken.id}`);
    } else if (chicken?.lastActiveMarketItem) {
      const marketItem = chicken.lastActiveMarketItem;
      formikRef.current.setValues({
        marketItemId: marketItem.id,
        nftContract: marketItem.nftContract,
        tokenId: marketItem.tokenId,
        price: marketItem.price,
        minimum: marketItem.minimum || '',
        tradeType: marketItem.tradeType,
        usdPrice: (marketItem.price * coinRate.eth).toFixed(2),
      });

      setTradeType(marketItem.tradeType);
    }
  }, [chicken, isOwner, navigate, coinRate]);

  return (
    <div>
      {chicken && (
        <div className="listing-page">
          <div className="container">
            <div className="row">
              <div className="col-md-7">
                <div className="listing-img">
                  <ChickenImg src={chicken.image} size={310} />
                </div>
                <div className="chicken-box-lg chicken-box-listing">
                  <div className="table-responsive">
                    <table className="table">
                      <tbody>
                        <tr>
                          <th>{t('HERITAGE')}</th>
                          <th>{t('PERFECTION')}</th>
                          <th>{t('STOCK')}</th>
                          <th className="removeBorder">{t('TALENT')}</th>
                        </tr>
                        <tr>
                          <td>{chicken.heritage}</td>
                          <td>
                            {chicken.perfection}
                            %
                          </td>
                          <td>{chicken.stock}</td>
                          <td className="removeBorder">{chicken.talent}</td>

                        </tr>
                        <tr>
                          <th>{t('PECKING_ORDER')}</th>
                          <th>{t('HISTORY')}</th>
                          <th>{t('RACES')}</th>
                          <th className="removeBorder">{t('WINNINGS')}</th>

                        </tr>
                        <tr>
                          <td><span className="text-classwhite">{chicken?.peckingOrder}</span></td>
                          <td>{`${chicken?.firsts}/${chicken?.seconds}/${chicken?.thirds}`}</td>
                          <td>{chicken.races}</td>
                          <td className="removeBorder">{formatCurrency(chicken?.earnings)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className="col-md-5">
                <Formik
                  innerRef={formikRef}
                  initialValues={{
                    price: '',
                    usdPrice: '',
                    minimum: '',
                    tradeType: 0,
                  }}
                  validationSchema={tradeType === MarketplaceTradeType.OfferOnly ? listOffersOnlySchema : listSchema}
                  onSubmit={onSubmit}
                >
                  {({
                    touched, setFieldValue, values, errors,
                  }) => (
                    <div className="listing-details">
                      <div className="row items-center mb-4">
                        <div className="col-sm-4 col-md-4">
                          <h3 className="mt-3">{t('LISTING_TYPE')}</h3>
                        </div>
                        <div className="col-sm-8 col-md-8">
                          <Select
                            selectValue
                            value={values.tradeType}
                            options={tradeTypes}
                            isMulti={false}
                            isSearchable={false}
                            closeMenuOnSelect
                            height={44}
                            onChange={onChangeListType}
                          />
                        </div>
                      </div>
                      {values.tradeType !== MarketplaceTradeType.OfferOnly && (
                        <>
                          <div className="row items-center mb-4">
                            <div className="col-sm-4 col-md-4">
                              <h3 className="mt-3">{t('PRICE')}</h3>
                            </div>
                            <div className="col-sm-4 col-md-4">
                              <label>{t('ETH')}</label>
                              <div id="input_container">
                                <input value={values.price} onChange={onChangeEthPrice} type="number" placeholder="0.00" className="form-control" id="input" />
                                <img src={IMAGES_URL.WETH} id="input_img" alt="" />
                              </div>
                            </div>
                            <div className="col-sm-4 col-md-4">
                              <label>{t('USD')}</label>
                              <div id="input_container">
                                <input value={values.usdPrice} onChange={onChangeUsdPrice} type="number" placeholder="0.00" className="form-control" id="input" />
                                <img src={IMAGES_URL.ICONS.ICON_DOLLAR} id="input_img2" alt="" />
                              </div>
                            </div>
                            <div className="offset-4 col-8">
                              {errors.price && touched.price && <div className="error-msg">{typeof errors.price === 'string' ? errors.price : errors.price[0]}</div>}
                            </div>
                          </div>
                          {/* <div className="row mt-2 mb-4">
                            <div className="col-sm-4 col-md-4">
                              <h3 className="mt-3">{t('TRADE')}</h3>
                            </div>
                            <div className="col-sm-8 col-md-8">
                              <div className="trade-options">
                                <div className="trade-option" onClick={(() => onChangeTradeType(MarketplaceTradeType.NoTrade))}>
                                  <img src={values.tradeType === MarketplaceTradeType.NoTrade ? IMAGES_URL.TRADE.NO_TRADE_ON : IMAGES_URL.TRADE.NO_TRADE_OFF} className="icon-card" alt="" />
                                </div>
                                <div className="trade-option" onClick={(() => onChangeTradeType(MarketplaceTradeType.Any))}>
                                  <img src={values.tradeType === MarketplaceTradeType.Any ? IMAGES_URL.TRADE.TRADE_ANY_ON : IMAGES_URL.TRADE.TRADE_ANY_OFF} className="icon-card" alt="" />
                                </div>
                                <div className="trade-option" onClick={(() => onChangeTradeType(MarketplaceTradeType.Preference))}>
                                  <img src={values.tradeType === MarketplaceTradeType.Preference ? IMAGES_URL.TRADE.TRADE_PREF_ON : IMAGES_URL.TRADE.TRADE_PREF_OFF} className="icon-card" alt="" />
                                </div>
                                <div className="trade-option" onClick={(() => onChangeTradeType(MarketplaceTradeType.CustomPreference))}>
                                  <img src={values.tradeType === MarketplaceTradeType.CustomPreference ? IMAGES_URL.TRADE.TRADE_PREF_CUSTOM_ON : IMAGES_URL.TRADE.TRADE_PREF_CUSTOM_OFF} className="icon-card" alt="" />
                                </div>
                              </div>
                            </div>
                          </div> */}
                        </>
                      )}
                      {values.tradeType !== MarketplaceTradeType.NoTrade && (
                        <div className="row items-center">
                          <div className="offset-sm-4 col-sm-4 col-md-4">
                            <label>{t('MINIMUM')}</label>
                            <div id="input_container">
                              <input type="number" placeholder="0.00" value={values.minimum} onChange={onChangeMinPrice} className="form-control" id="input" />
                              <img src={IMAGES_URL.WETH} id="input_img" alt="" />
                            </div>
                          </div>
                          {errors.minimum && touched.minimum && <div className="offset-4 col-8 error-msg">{typeof errors.minimum === 'string' ? errors.minimum : errors.minimum[0]}</div>}
                        </div>
                      )}
                      <div className="row mt-4">
                        <div className="col-sm-4 col-md-4" />
                        {hasMarketItem ? (
                          <>
                            <div className="col-sm-4 col-md-4">
                              <p><a className="btn btn-list" onClick={onEditList}>{t('EDIT')}</a></p>
                            </div>
                            <div className="col-sm-4 col-md-4">
                              <p><a className="btn btn-unlist" onClick={onUnList}>{t('UNLIST')}</a></p>
                            </div>
                          </>
                        ) : (
                          <div className="col-sm-4 col-md-4">
                            <p><a className="btn btn-list" onClick={onList}>{t('LIST')}</a></p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </Formik>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
