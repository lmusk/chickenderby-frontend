/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {
  useMemo, useState, useCallback, useEffect,
} from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import Web3 from 'web3';
import NP from 'number-precision';
import ContentLoader from 'react-content-loader';

import './styles.css';

import { useWalletContext } from 'src/contexts/walletProvider';
import {
  isLoggedInSelector, userWalletIdSelector, userWalletSelector,
} from 'src/store/userWallet/selector';
import { coinPresaleContractService, usdtContractService } from 'src/services/contracts';
import { formatNumber, normalizeNumber } from 'src/utils/utils';
import { LoadingModal } from 'src/modals/loadingModal';
import { events, EventsEnum } from 'src/events';
import { IMAGES_URL } from 'src/constant/images';
import { ICoinSaleTransactionMined } from 'src/models';
import { Link } from 'react-router-dom';
import { Confetti } from './confetti';

export function CoinMint() {
  const { onLogin } = useWalletContext();

  const isLoggedIn = useSelector(isLoggedInSelector);
  const userWalletId = useSelector(userWalletIdSelector);
  const userWallet = useSelector(userWalletSelector);

  const [isPaused, setIsPaused] = useState(true);
  const [isNextStepValid, setIsNextStepValid] = useState(true);
  const [presaleProgress, setPresaleProgress] = useState('0%');
  const [totalSoldPrice, setTotalSoldPrice] = useState(0);
  const [currentStepPriceUSDT, setCurrentStepPriceUSDT] = useState(0);
  const [currentStepPriceETH, setCurrentStepPriceETH] = useState(0);
  const [nextStepPrice, setNextStepPrice] = useState(0);
  const [stageGoalPrice, setStageGoalPrice] = useState(0);
  const [totalTokensSold, setTotalTokensSold] = useState(0);
  const [totalPresaleAmount, setTotalPresaleAmount] = useState(0);
  const [userDeposits, setUserDeposits] = useState(0);
  const [bawkBalance, setEthBalance] = useState(0);
  const [usdtBalance, setUsdtBalance] = useState(0);

  const [currency, setCurrency] = useState('ETH');
  const [amount, setAmount] = useState('0');
  const [currencyAmount, setCurrencyAmount] = useState('0');
  const [isLoading, setIsLoading] = useState(false);
  const [runConfetti, setRunConfetti] = useState(null);
  const [ready, setReady] = useState(false);

  const exchangeRate = useMemo(
    () => (currency === 'USDT' ? currentStepPriceUSDT : currentStepPriceETH),
    [currency, currentStepPriceETH, currentStepPriceUSDT],
  );

  const loadingTitle = useMemo(() => {
    if (isLoading) {
      return 'Please confirm the transaction\n in MetaMask';
    }

    return '';
  }, [isLoading]);

  const loadingDescription = useMemo(() => {
    if (isLoading) {
      return 'To complete your transaction click Confirm\n in the MetaMask window';
    }

    return '';
  }, [isLoading]);

  const loadingTip = useMemo(() => {
    if (isLoading) {
      return 'Tip: If MetaMask does not appear automatically,\n click on the MetaMask icon in your browser notification toolbar';
    }

    return '';
  }, [isLoading]);

  const isNotEnoughBalance = useMemo(() => (
    currency === 'ETH'
      ? bawkBalance < Number(currencyAmount)
      : usdtBalance < Number(currencyAmount)
  ), [bawkBalance, usdtBalance, currency, currencyAmount]);

  const getContractInfo = useCallback(async () => {
    const info = await coinPresaleContractService.getPresaleInfo();
    setIsNextStepValid(info.isNextStepValid);

    if (info.stageGoalPrice > 0) {
      const progress = Math.floor((info.totalSoldPrice / info.stageGoalPrice) * 100);
      setPresaleProgress(`${progress}%`);
    }

    setTotalSoldPrice(info.totalSoldPrice);
    setCurrentStepPriceUSDT(info.currentStepPrice);
    setCurrentStepPriceETH(info.currentStepPriceETH);
    setNextStepPrice(info.nextStepPrice);
    setStageGoalPrice(info.stageGoalPrice);
    setTotalTokensSold(info.totalTokensSold);
    setTotalPresaleAmount(info.totalPresaleAmount);
    setIsPaused(info.paused);
    setReady(true);
  }, []);

  const getUserDeposits = useCallback(async () => {
    if (userWalletId) {
      const deposits = await coinPresaleContractService.getUserDeposits(userWalletId);
      setUserDeposits(deposits);

      const eth = await coinPresaleContractService.getEthBalance(userWalletId);
      setEthBalance(Number(Web3.utils.fromWei(eth)));

      const usdt = await usdtContractService.getBalance(userWalletId);
      setUsdtBalance(Number(usdt) / 1e6);
    }
  }, [userWalletId]);

  const transactionMined = useCallback((eventData: ICoinSaleTransactionMined) => {
    setRunConfetti(new Date());
    toast.success(`Successfully purchased ${eventData.amount} BAWK!`);

    getContractInfo();
    getUserDeposits();
  }, [getContractInfo, getUserDeposits]);

  const updateCurrencyAmount = useCallback((amountValue: string) => {
    const currencyAmountTemp = Number(amountValue) * exchangeRate;
    setCurrencyAmount(String(roundCurrencyAmount(currencyAmountTemp)));
  }, [exchangeRate]);

  useEffect(() => {
    events.on(EventsEnum.CoinSaleTransactionMined, transactionMined);

    return () => {
      events.off(EventsEnum.CoinSaleTransactionMined, transactionMined);
    };
  }, [transactionMined]);

  useEffect(() => {
    getContractInfo();
  }, [getContractInfo]);

  useEffect(() => {
    updateCurrencyAmount(amount);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency, updateCurrencyAmount]);

  useEffect(() => {
    getUserDeposits();
  }, [getUserDeposits]);

  const onChangeAmount = (val: string) => {
    const value = Number(val);
    const amountValue = String(Math.floor(value));

    setAmount(amountValue);
    updateCurrencyAmount(amountValue);
  };

  const onChangeCurrencyAmount = (val: string) => {
    const value = val.replace(/-/g, '');
    const amountValue = `${Math.floor(Number(value) / exchangeRate)}`;

    setCurrencyAmount(value);
    setAmount(amountValue);
  };

  const onMax = () => {
    const value = currency === 'ETH'
      ? String(truncateETH(bawkBalance))
      : String(truncateUSDT(usdtBalance));

    onChangeCurrencyAmount(value);
  };

  const onBuy = async () => {
    setIsLoading(true);

    if (!isLoggedIn) {
      onLogin();

      setIsLoading(false);
      return;
    }

    try {
      if (currency === 'ETH') {
        await coinPresaleContractService.buyWithEth(userWalletId, Number(amount));
      } else {
        await coinPresaleContractService.buyWithUSDT(userWalletId, Number(amount));
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const truncateETH = (eth: number) => NP.strip(Math.floor(eth * 1e6) / 1e6);
  const truncateUSDT = (usdt: number) => NP.strip(Math.floor(usdt * 1e2) / 1e2);
  const roundCurrencyAmount = (eth: number) => NP.strip(Math.ceil(eth * 1e6) / 1e6);

  const isPreSaleButtonDisabled = isPaused || (isLoggedIn && (totalTokensSold >= totalPresaleAmount || parseInt(amount) <= 0 || isNotEnoughBalance));
  const preSaleButtonText = isPaused ? 'Coming Soon' : isLoggedIn ? 'Buy Now' : 'Connect Wallet';

  return (
    <div className="coin-mint-container">
      <div className="coin-mint">
        <div className="coin-mint-top">
          {ready ? (
            <div className="progress-bar-container">
              <div className="percent">{presaleProgress}</div>
              {isNextStepValid && (
                <div className="next-stage">
                  {`Next stage price: $${nextStepPrice}`}
                </div>
              )}
              <div className="progress-bar" style={{ width: presaleProgress }} />
            </div>
          ) : (
            <ContentLoader className="progress-bar-loading" viewBox="0 0 500 60" max={500} gradientRatio={1.2} backgroundColor="#d6d6d6">
              <rect x="0" y="0" rx="10" ry="10" width="500" height="60" />
            </ContentLoader>
          )}

          <div className="progress-bar-bottom d-flex justify-between">
            {ready ? (
              <p className="raised">
                {`Raised: $${normalizeNumber(truncateUSDT(totalSoldPrice), 2)} / $${normalizeNumber(stageGoalPrice, 0)}`}
              </p>
            ) : (
              <ContentLoader viewBox="0 0 150 20" width={150} gradientRatio={1.2} backgroundColor="#d6d6d6">
                <rect x="0" y="0" rx="5" ry="5" width="150" height="20" />
              </ContentLoader>
            )}
          </div>
          {ready ? (
            <div className="currency-switch">
              <div onClick={() => setCurrency('ETH')} className={`switch-item ${currency === 'ETH' ? 'selected' : ''}`}>
                <img src={IMAGES_URL.ICONS.ETH_ICON} width={24} height={24} alt="" className="mr-2" />
                ETH
              </div>
              <div onClick={() => setCurrency('USDT')} className={`switch-item ${currency === 'USDT' ? 'selected' : ''}`}>
                <img src={IMAGES_URL.ICONS.USDT_ICON} width={24} height={24} alt="" className="mr-2" />
                USDT
              </div>
            </div>
          ) : (
            <ContentLoader className="currency-switch-loading" viewBox="0 0 300 50" width={300} gradientRatio={1.2} backgroundColor="#d6d6d6">
              <rect x="0" y="0" rx="10" ry="10" width="300" height="50" />
            </ContentLoader>
          )}
          {/* {isLoggedIn && (
            <p className="balance">
              {currency === 'ETH' ? `Balance: ${truncateETH(bawkBalance)} ETH` : `Balance: ${normalizeNumber(truncateUSDT(usdtBalance), 2)} USDT`}
            </p>
          )} */}
        </div>
        <div className="coin-mint-bottom">
          {/* <div className="sale-info d-flex justify-between">
            <div className="input-label">{`PAY ${currency}`}</div>
            {ready ? (
              <div className="coin-price">
                {`1 BAWK = ${currentStepPriceUSDT} USDT`}
              </div>

            ) : (
              <ContentLoader viewBox="0 0 150 20" width={150} gradientRatio={1.2} backgroundColor="#d6d6d6">
                <rect x="0" y="0" rx="5" ry="5" width="150" height="20" />
              </ContentLoader>
            )}
            <div className="input-label">Receive BAWK</div>
          </div> */}

          <div className="input-container">
            <div className="input-wrap">
              <div>
                <div className="input-label">{`Pay ${currency}`}</div>
                <input
                  type="number"
                  min="0"
                  value={currencyAmount}
                  onChange={(event) => onChangeCurrencyAmount(event.target.value)}
                />
              </div>
              <div className="balance">
                {currency === 'ETH' ? `Balance ${formatNumber(truncateETH(bawkBalance), '0,0.00a')}` : `Balance ${formatNumber(truncateUSDT(usdtBalance), '0,0.00a')}`}
                <div
                  className="max"
                  onClick={() => onMax()}
                >
                  Max
                </div>
              </div>
            </div>
            <div className="input-wrap">
              <div>
                <div className="input-label">Receive BAWK</div>
                <input
                  type="number"
                  min="0"
                  value={amount}
                  onChange={(event) => onChangeAmount(event.target.value)}
                />
              </div>
              <div>
                <div className="input-label text-right">BAWK</div>
                <div className="coin-unit">{`Balance ${formatNumber(userDeposits, '0,0.00a')}`}</div>
              </div>
            </div>
          </div>

          {isNotEnoughBalance && (
            <div className="not-enough">
              {`You don't have enough ${currency} to pay for this transaction`}
            </div>
          )}
        </div>
        <div
          className={`mint-btn ${isPreSaleButtonDisabled ? 'disabled' : ''}`}
          onClick={onBuy}
        >
          {preSaleButtonText}
        </div>
      </div>
      <Confetti runConfetti={runConfetti} />
      <LoadingModal
        open={isLoading}
        title={loadingTitle}
        description={loadingDescription}
        tip={loadingTip}
      />
    </div>
  );
}
