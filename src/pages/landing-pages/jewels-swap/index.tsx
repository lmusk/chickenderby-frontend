import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import './styles.css';
import { IMAGES_URL } from 'src/constant/images';
import { isLoggedInSelector, userWalletIdSelector } from 'src/store/userWallet/selector';
import { useSelector } from 'react-redux';
import { useWalletContext } from 'src/contexts/walletProvider';
import { toast } from 'react-toastify';
import { jewelsContractService, polygonUsdcContractService } from 'src/services/contracts';
import { formatNumber, truncateToDecimals } from 'src/utils/utils';
import { EventsEnum, events } from 'src/events';
import { IJewelTransactionMined } from 'src/models/jewels.type';
import { LoadingModal } from 'src/modals/loadingModal';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import NP from 'number-precision';
import { CheckIcon } from 'src/components/check-icon';
import { useThemeContext } from 'src/contexts/theme';
import mobJewels from '../../../assets/images/jewels/mobjewels.png';

export function JewelsSwap() {
  const { onLogin } = useWalletContext();
  const { themeColors } = useThemeContext();
  const isLoggedIn = useSelector(isLoggedInSelector);
  const [rate, setRate] = useState(0);
  const [type, setType] = useState<string>('buy');
  const [jewelsAmount, setJewelsAmount] = useState<string>();
  const [usdcAmount, setUsdtAmount] = useState<string>();
  const [jewelsBalance, setJewelsBalance] = useState(0);
  const [usdcBalance, setUsdcBalance] = useState(0);
  const [jewelsDecimals] = useState(18);
  const [usdcDecimals] = useState(6);
  const userWalletId = useSelector(userWalletIdSelector);
  const [isLoading, setIsLoading] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const isBuy = useMemo(() => type === 'buy', [type]);
  const jewelsBalanceEther = useMemo(() => Number(jewelsBalance) / (10 ** jewelsDecimals), [jewelsBalance, jewelsDecimals]);
  const usdcBalanceEther = useMemo(() => Number(usdcBalance) / (10 ** usdcDecimals), [usdcBalance, usdcDecimals]);

  const isNotEnoughBalance = useMemo(() => (
    isBuy
      ? Number(usdcBalanceEther) < Number(usdcAmount)
      : Number(jewelsBalanceEther) < Number(jewelsAmount)
  ), [isBuy, usdcBalanceEther, jewelsBalanceEther, usdcAmount, jewelsAmount]);

  const isDisabled = useMemo(() => isLoggedIn && (!Number(jewelsAmount) || !rate || isLoading || !isReady), [jewelsAmount, isLoading, isReady, isLoggedIn, rate]);
  const amount = useMemo(
    () => BigInt(Math.floor(NP.times(Number(jewelsAmount || 0), (10 ** jewelsDecimals)))).toString(),
    [jewelsAmount, jewelsDecimals],
  );

  const onChangeUsdcAmount = (value: string) => {
    setUsdtAmount(truncateToDecimals(Number(value), 6).toString());
    setJewelsAmount(truncateToDecimals(NP.times(Number(value), rate), 6).toString());
  };

  const onChangeJewelsAmount = (value: string) => {
    console.log(value, Number(value));
    setJewelsAmount(truncateToDecimals(Number(value), 6).toString());
    setUsdtAmount(truncateToDecimals(NP.divide(Number(value), rate), 6).toString());
  };

  const onBuy = async () => {
    if (!isLoggedIn) {
      onLogin();
      return;
    }

    if (isNotEnoughBalance) {
      toast.error('Insufficient JEWELS Balance.');
      return;
    }

    setIsLoading(true);

    try {
      await jewelsContractService.mint(userWalletId, amount);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const onWithdraw = async () => {
    if (!isLoggedIn) {
      onLogin();
      return;
    }

    if (isNotEnoughBalance) {
      toast.error('Insufficient JEWELS Balance.');
      return;
    }

    setIsLoading(true);

    try {
      await jewelsContractService.burn(userWalletId, amount);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const getBalances = useCallback(async () => {
    if (!userWalletId || !isLoggedIn) {
      setUsdcBalance(0);
      setJewelsBalance(0);

      return;
    }

    try {
      setIsReady(false);

      const uBalance = await polygonUsdcContractService.getBalance(userWalletId);
      const jBalance = await jewelsContractService.getBalance(userWalletId);

      setUsdcBalance(uBalance);
      setJewelsBalance(jBalance);
      setIsReady(true);
    } catch (err) {
      toast.error(err.message);
    }
  }, [userWalletId, isLoggedIn]);

  const mintTransactionMined = useCallback((eventData: IJewelTransactionMined) => {
    const jewels = NP.divide(Number(eventData.amount), (10 ** jewelsDecimals)).toFixed(2);
    toast.success(`Successfully purchased ${jewels} $Jewels`);

    getBalances();
    setUsdtAmount('');
    setJewelsAmount('');
  }, [getBalances, jewelsDecimals]);

  const burnTransactionMined = useCallback((eventData: IJewelTransactionMined) => {
    const jewels = NP.divide(Number(eventData.amount), (10 ** jewelsDecimals)).toFixed(2);
    toast.success(`Successfully withdraw ${jewels} $Jewels`);

    getBalances();
    setUsdtAmount('');
    setJewelsAmount('');
  }, [getBalances, jewelsDecimals]);

  const getRate = useCallback(async () => {
    try {
      const res = await jewelsContractService.calcUsdcAmount((10 ** jewelsDecimals).toString());
      setRate(Math.floor(NP.divide(1, NP.divide(Number(res), 10 ** usdcDecimals))));
    } catch (err) {
      toast.error(err.message);
    }
  }, [usdcDecimals, jewelsDecimals]);

  useEffect(() => {
    events.on(EventsEnum.JewelsMintTransactionMined, mintTransactionMined);

    return () => {
      events.off(EventsEnum.JewelsMintTransactionMined, mintTransactionMined);
    };
  }, [mintTransactionMined]);

  useEffect(() => {
    events.on(EventsEnum.JewelsBurnTransactionMined, burnTransactionMined);

    return () => {
      events.off(EventsEnum.JewelsBurnTransactionMined, burnTransactionMined);
    };
  }, [burnTransactionMined]);

  useEffect(() => {
    getRate();
  }, [getRate]);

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

  useEffect(() => {
    getBalances();
  }, [getBalances]);

  return (
    <div className="jewels-sale-container">
      <div className="mobile-jewels-div">
        <img src={mobJewels} alt="mob-jewels" />
      </div>
      <div className="container">
        <h1>Jewels Swap</h1>
        <div className="jewels-pills-wrapper">
          <Tabs
            activeKey={type}
            transition={false}
            onSelect={((key) => setType(key))}
            id="noanim-tab-example"
            className="mb-3"
          >
            <Tab eventKey="buy" title="buy Jewels ">
              <BuyJewelComp
                usdcAmount={usdcAmount}
                jewelsAmount={jewelsAmount}
                usdcBalance={usdcBalanceEther}
                jewelsBalance={jewelsBalanceEther}
                onChangeUsdcAmount={onChangeUsdcAmount}
                onChangeJewelsAmount={onChangeJewelsAmount}
                isBuy
                rate={rate}
              />
              <button disabled={isDisabled} className="jewels-buy-btn" type="button" onClick={onBuy}>Buy</button>
            </Tab>
            <Tab eventKey="sell" title="Withdraw USDC">
              <BuyJewelComp
                usdcAmount={usdcAmount}
                jewelsAmount={jewelsAmount}
                usdcBalance={usdcBalanceEther}
                jewelsBalance={jewelsBalanceEther}
                onChangeUsdcAmount={onChangeUsdcAmount}
                onChangeJewelsAmount={onChangeJewelsAmount}
                rate={rate}
              />
              <button disabled={isDisabled} className="jewels-buy-btn" type="button" onClick={onWithdraw}>Withdraw USDC</button>
            </Tab>
          </Tabs>

        </div>
        {/* <div className="fund-your-photo-div">
          <p className="always-derby">
            <CheckIcon color={themeColors.text} />
            {' '}
            70 JEWELS = 1.00 USDC, Always.
          </p>
          <p className="derby-any-time">
            <CheckIcon color={themeColors.text} />
            {' '}
            JEWELS can be cashed out at any time
          </p>
        </div> */}
      </div>
      <LoadingModal
        open={isLoading}
        title={loadingTitle}
        description={loadingDescription}
        tip={loadingTip}
      />
    </div>
  );
}

function BuyJewelComp({
  usdcAmount,
  jewelsAmount,
  jewelsBalance,
  usdcBalance,
  onChangeUsdcAmount,
  onChangeJewelsAmount,
  rate,
  isBuy,
}: {
  usdcAmount: string,
  jewelsAmount: string,
  jewelsBalance: number,
  usdcBalance: number,
  onChangeUsdcAmount: (value: string) => void,
  onChangeJewelsAmount: (value: string) => void,
  rate: number
  isBuy?: boolean
}) {
  const inputAmount = useMemo(() => (isBuy ? usdcAmount : jewelsAmount), [isBuy, usdcAmount, jewelsAmount]);
  const destAmount = useMemo(() => (!isBuy ? usdcAmount : jewelsAmount), [isBuy, usdcAmount, jewelsAmount]);
  return (
    <div className="jewels-sale">
      <div className="jewels-sale-wrap">
        <div className="coin-wrap">
          <p>You pay</p>
          <div className="coin-input-wrap">
            <input
              placeholder="0"
              type="number"
              disabled={!rate}
              value={inputAmount}
              onChange={(e) => (isBuy ? onChangeUsdcAmount(e.target.value) : onChangeJewelsAmount(e.target.value))}
            />
            <div className="currency-wrap">
              {isBuy ? (
                <>
                  <img src={IMAGES_URL.ICONS.USDC_ICON} width={24} height={24} alt="" className="ml-2" />
                  <p className="ml-1">USDC</p>
                </>
              ) : <p className="ml-21">JEWELS</p>}
            </div>
          </div>
          <div className="balance-wrap">
            <div className="balance">
              Balance
              {' '}
              {!isBuy ? formatNumber(jewelsBalance, '0,0.00') : formatNumber(usdcBalance, '0,0.00')}
            </div>
            <div onClick={() => (isBuy ? onChangeUsdcAmount(usdcBalance.toString()) : onChangeJewelsAmount(jewelsBalance.toString()))} className="max">Max</div>
          </div>
        </div>
        <div className="coin-wrap">
          <p>You receive</p>
          <div className="coin-input-wrap">
            <input
              disabled={!rate}
              type="number"
              placeholder="0"
              value={destAmount}
              onChange={(e) => (!isBuy ? onChangeUsdcAmount(e.target.value) : onChangeJewelsAmount(e.target.value))}
            />
            <div className="currency-wrap">
              {!isBuy ? (
                <>
                  <img src={IMAGES_URL.ICONS.USDC_ICON} width={24} height={24} alt="" className="ml-2" />
                  <p className="ml-1">USDC</p>
                </>
              ) : <p className="ml-21">JEWELS</p>}
            </div>
          </div>
          <div className="balance-wrap">
            <div className="balance">
              Balance
              {' '}
              {isBuy ? formatNumber(jewelsBalance, '0,0.00') : formatNumber(usdcBalance, '0,0.00')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JewelsSwap;
