import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';
import Web3 from 'web3';
import { useDispatch, useSelector } from 'react-redux';
import { useWalletContext } from 'src/contexts/walletProvider';
import {
  checkLastLandMintRequest, checkLandMintRequest, landMintRequest, landMintFailed, clearIsMinted,
} from 'src/store/land/reducer';
import {
  biconomyLoadedSelector, isLoggedInSelector, userWalletIdSelector, jewelsBalanceSelector,
} from 'src/store/userWallet/selector';
import { formatCurrency, normalizeNumber } from 'src/utils/utils';
import { landContractService } from 'src/services/contracts';
import * as utils from 'src/utils/utils';
import { toast } from 'react-toastify';
import { LandMintComplete } from 'src/modals/landMintComplete';
import {
  isCheckedMintSelector, isMintedSelector, isMintingSelector,
} from 'src/store/land/selector';
import { checkIsDeployingRequest } from 'src/store/races/action';
import { toastService } from 'src/services/toastService';
import { useTranslation } from 'react-i18next';
import { LAND_MINT_CONTRACT, WETH_CONTRACT } from 'src/abis';

export function LandMint() {
  const dispatch = useDispatch();
  const { onLogin } = useWalletContext();

  const biconomyLoaded = useSelector(biconomyLoadedSelector);
  const isLoggedIn = useSelector(isLoggedInSelector);
  const userWalletId = useSelector(userWalletIdSelector);
  const jewelsBalance = useSelector(jewelsBalanceSelector);
  const isMinting = useSelector(isMintingSelector);
  const isMinted = useSelector(isMintedSelector);
  const isCheckedMint = useSelector(isCheckedMintSelector);

  const [amount, setAmount] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [maxAmount, setMaxAmount] = useState(1);
  const [soldCount, setSoldCount] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [isApproved, setIsApproved] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openTransactionComplete, setOpenTransactionComplete] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isPublicSale, setIsPublicSale] = useState(false);
  const [isOwnerSale, setIsOwnerSale] = useState(false);

  const [price, setPrice] = useState('0');
  const [landCount, setLandCount] = useState(0);

  const priceEther = useMemo(() => Web3.utils.fromWei(price, 'ether'), [price]);
  const totalPrice = useMemo(() => Web3.utils.toBN(price).mul(Web3.utils.toBN(amount)), [price, amount]);

  const getLandContractInfo = useCallback(async () => {
    if (!biconomyLoaded) {
      return;
    }

    try {
      const res = await landContractService.getLandInfo();

      setIsPublicSale(res[0]);
      setIsOwnerSale(res[1]);
      setIsPaused(res[2]);
      setSoldCount(res[3]);
      setMaxAmount(res[4]);
      setPrice(res[5]);
      setTotalCount(res[6]);

      setIsReady(true);
    } catch (err) {
      //
    }
  }, [biconomyLoaded]);

  const loadOwnerLandCount = useCallback(async () => {
    if (!biconomyLoaded || !isLoggedIn || !userWalletId) {
      return;
    }

    try {
      const count = await landContractService.getOwnerLandCount(userWalletId);
      setLandCount(count);
    } catch (err) {
      //
    }
  }, [biconomyLoaded, isLoggedIn, userWalletId]);

  const increaseAmount = () => {
    if (amount === maxAmount) {
      return;
    }

    setAmount(amount + 1);
  };

  const decreaseAmount = () => {
    if (amount === 1) {
      return;
    }

    setAmount(amount - 1);
  };

  const onMint = async () => {
    if (!isLoggedIn) {
      onLogin();
      return;
    }

    if (!isReady) {
      return;
    }

    const weth = await landContractService.getTokenBalance(userWalletId, WETH_CONTRACT.address);
    const balance = Web3.utils.fromWei(weth, 'wei');

    if (Web3.utils.toBN(balance).lt(totalPrice)) {
      toast(<InefficientFundsMsg balance={balance} fee={totalPrice.toString()} count={amount} />, { type: 'warning' });

      return;
    }

    const allowance = await landContractService.getTokenAllowance(userWalletId, WETH_CONTRACT.address);

    const approved = Web3.utils
      .toBN(allowance)
      .gte(totalPrice);

    setIsApproved(approved);

    dispatch(checkLandMintRequest({}));
  };

  const mint = useCallback(async () => {
    try {
      setIsApproving(false);
      setIsConfirm(true);
      const { signature, deadline } = await landContractService.landMint(userWalletId, amount);

      dispatch(landMintRequest({
        amount,
        signature,
        deadline,
      }));
    } catch (err) {
      toastService.send(err.message, 'error');
      dispatch(landMintFailed(err));
    } finally {
      setIsConfirm(false);
    }
  }, [dispatch, userWalletId, amount]);

  const mintWithApprove = useCallback(async () => {
    setIsApproving(true);

    setIsApproving(true);
    const maxQty = Web3.utils.toWei(
      Web3.utils.toBN(2 ** 64 - 1),
      'ether',
    );
    const hexQty = Web3.utils.toHex(maxQty);

    const functionSignature = landContractService.getApproveSignature(hexQty, WETH_CONTRACT.address);

    try {
      await landContractService.approveTokenAllowance(
        userWalletId,
        functionSignature,
        WETH_CONTRACT.address,
        {
          onTx: async (tx: string) => {
            //
          },
          onError: async (err: any) => {
            toastService.send(err.message, 'error');
            dispatch(landMintFailed(err));
            await utils.sleep(1000);
            setIsApproving(false);
          },
          onSubmit: async (err: any, result: any) => {
            //
          },
          onReceipt: async (receipt: any) => {
            await mint();
          },
        },
      );
    } catch (err) {
      toastService.send(err.message, 'error');
      dispatch(landMintFailed(err));
    }
  }, [mint, dispatch, userWalletId]);

  const checkAndMint = useCallback(async () => {
    if (!isCheckedMint) {
      return;
    }

    if (!isApproved) {
      mintWithApprove();
      return;
    }

    mint();
  }, [isCheckedMint, isApproved, mint, mintWithApprove]);

  const toggleCompleteTransaction = async (isOpen: boolean) => {
    if (isOpen) {
      setOpenTransactionComplete(true);
      return;
    }

    await utils.sleep(500);
    setOpenTransactionComplete(false);
  };

  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.MINT_LAND' });

  useEffect(() => {
    if (isMinted) {
      dispatch(clearIsMinted({}));
      getLandContractInfo();
      loadOwnerLandCount();
    }
  }, [dispatch, isMinted, getLandContractInfo, loadOwnerLandCount]);

  useEffect(() => {
    toggleCompleteTransaction(isMinting);
    dispatch(checkIsDeployingRequest());
  }, [dispatch, isMinting]);

  useEffect(() => {
    checkAndMint();
  }, [checkAndMint]);

  useEffect(() => {
    getLandContractInfo();
  }, [getLandContractInfo]);

  useEffect(() => {
    loadOwnerLandCount();
  }, [loadOwnerLandCount]);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(checkLastLandMintRequest(false));
    }
  }, [dispatch, isLoggedIn]);

  if (!isReady) {
    return <></>;
  }

  return (
    <div className="mint-land">
      {isLoggedIn ? (
        <div className="land-container">
          <h1>
            {(isPaused || (!isPublicSale && !isOwnerSale)) ? t('DROP_COMMING_SOON') : isPublicSale ? t('PUBLIC_DROP_LIVE_NOW') : t('HOLDERS_DROP_LIVE_NOW')}
          </h1>
          <h5 className="mt-2">
            {t('OVER_LANDS_SOLD_OUT_OF', { soldCount_currency: formatCurrency(soldCount, 'USD', '0,0'), totalCount_currency: formatCurrency(totalCount, 'USD', '0,0') })}
          </h5>
          <div className="mt-4 flex items-center justify-center">
            <a className="btn btn-minus" onClick={decreaseAmount}>-</a>
            <h5 className="amount">{amount}</h5>
            <a className="btn btn-plus" onClick={increaseAmount}>+</a>
          </div>
          <div className="mt-4 flex items-center justify-center">
            <p className="ml-4 mr-4">
              {t('TOTAL_COST')}
              {' '}
              <b>
                {normalizeNumber(amount * Number(priceEther))}
                {' '}
                WETH
              </b>
            </p>
            {isLoggedIn && (
              <p className="ml-4 mr-4">
                {t('YOUR_BALANCE')}
                {' '}
                <b>
                  {normalizeNumber(
                    jewelsBalance,
                  )}
                  {' '}
                  WETH
                </b>
              </p>
            )}
          </div>
          <a className="mt-3 btn btn-mint" onClick={onMint}>{t('MINT_LAND')}</a>
          {isLoggedIn && (
            <div className="mt-3">
              {/* <Link to="/my-lands">
                {t('SEE_YOUR_LAND')}
              </Link> */}
              <span>
                {'  '}
                {t('YOU_HAVE_LAND', { landCount })}
              </span>
            </div>
          )}
          <h5 className="mt-3">
            {t('MAXIMUM_OF_LANDS_PER_TRANSACTION', { maxAmount })}
          </h5>
          <ul className="mt-2">
            {/* <li>{t('YOU_WILL_BE_GIVEN')}</li> */}
            <li>{t('DROP_1_BUYERS')}</li>
            <li>{t('YOUR_LANDS_AND')}</li>
            <li>{t('THERE_IS_NO_GAS')}</li>
          </ul>
        </div>
      ) : (
        <div>
          <a className="mt-3 btn btn-mint" onClick={onLogin}>{t('CONNECT_WALLET')}</a>
        </div>
      )}
      <LandMintComplete open={openTransactionComplete} isApproving={isApproving} isConfirm={isConfirm} />
    </div>
  );
}

function InefficientFundsMsg({ balance, fee, count }: { balance: string, fee: string, count: number }) {
  const balanceText = normalizeNumber(Number(Web3.utils.fromWei(balance, 'ether')));
  const feeText = normalizeNumber(Number(Web3.utils.fromWei(fee, 'ether')));
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.MINT_LAND' });

  return (
    <p>
      {t('YOU_HAVE_INSUFFICIENT', { balanceText, count, feeText })}
      <br />
      {t('YOU_MAY_NEED')}
      {' '}
      <a href="https://bridge.umbria.network" target="_blank" rel="noreferrer">https://bridge.umbria.network</a>
    </p>
  );
}
