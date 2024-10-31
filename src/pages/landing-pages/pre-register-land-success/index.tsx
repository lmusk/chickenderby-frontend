import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { toast } from 'react-toastify';
import * as queryString from 'query-string';
import ContentLoader from 'react-content-loader';

import { IMAGES_URL } from 'src/constant/images';
import { preRegisterLandStatsSelector } from 'src/store/pre-register-land/selector';

import './style.css';
import { userWalletSelector } from 'src/store/userWallet/selector';
import { useIntersection } from 'src/utils/userIntersection';
import { LocalStorageService } from 'src/services/local-storage.service';
import { Confetti } from 'src/pages/coinMint/confetti';

export function PreRegisterLandSuccess() {
  const { isIntersecting, intersectionRef } = useIntersection();
  const userWallet = useSelector(userWalletSelector);
  const stats = useSelector(preRegisterLandStatsSelector);
  const [runConfetti, setRunConfetti] = useState(null);

  const totalCount = useMemo(() => stats.totalCount, [stats]);
  const plotName = useMemo(() => userWallet?.preRegisterLandInfo?.name, [userWallet]);
  const totalReferrals = useMemo(() => userWallet?.preRegisterLandInfo?.referrerCount || 0, [userWallet]);
  const referralLink = useMemo(() => `${window.location.protocol}//${window.location.host}/farm/${plotName}`, [plotName]);
  const postOnXLink = useMemo(() => {
    const text = `Pre-register for @chickenderbycom with my referral link to reserve your free land plot and receive 2 exclusive launch edition lootboxes when public beta releases!\n\n${referralLink}\n\n`;
    const hashtags = ['chickenderby'];
    const query = queryString.stringify({
      text,
      hashtags,
    });

    return `https://twitter.com/intent/tweet?${query}`;
  }, [referralLink]);

  useEffect(() => {
    if (!plotName) {
      return;
    }

    const localStorageService = LocalStorageService.getInstance();

    localStorageService.setFirstTimePreRegisteredLand(plotName);
    const isFirstTimePreRegisteredLand = localStorageService.isFirstTimePreRegisteredLand(plotName);

    if (isFirstTimePreRegisteredLand) {
      setRunConfetti(new Date());
    }
  }, [plotName]);

  return (
    <div className="pre-registration-land-success">
      <div className="pre-registration-land-success-wrap" ref={intersectionRef}>
        {isIntersecting ? (
          <img src={IMAGES_URL.COIN_SALE_LOGO} alt="logo" className="mb-4 pre-registration-land-logo" />
        ) : (
          <ContentLoader className="mb-4" viewBox="0 0 300 198" width={300} gradientRatio={1.2} backgroundColor="#d6d6d6">
            <rect x="0" y="0" rx="5" ry="5" width="300" height="198" />
          </ContentLoader>
        )}
        {isIntersecting ? (
          <h1 className="text-center">{'You\'ve reserved your land plot:'}</h1>
        ) : (
          <ContentLoader className="mb-5" viewBox="0 0 243 38" width={243} gradientRatio={1.2} backgroundColor="#d6d6d6">
            <rect x="0" y="0" rx="5" ry="5" width="243" height="38" />
          </ContentLoader>
        )}
        <div className="container">
          <div className="small-container">
            <h2 className="text-center">{plotName}</h2>
            <p className="text-center">Get more rewards by sharing your registration link:</p>

            <CopyToClipboard
              onCopy={() => toast.success(
                'URL copied to your clipboard',
              )}
              text={referralLink}
            >
              <a className="registration-link">
                {referralLink}
                <span className="fa fa-clone ml-2" />
              </a>
            </CopyToClipboard>

            <p className="text-center mt-5">
              <b>
                Total Referrals:
                {' '}
                <a>{totalReferrals}</a>
              </b>
            </p>
            <p className="text-center mt-5">
              <b>
                Pre-registered players:
                {' '}
                <a>{totalCount}</a>
              </b>
            </p>
            <p className="text-center mt-5">You`ll receive 1 additional lootbox for each player that pre-registers using your link. Players who use your link will receive 2 lootboxes instead of 1. All land plots and loot boxes will be distributed when the CDW beta is launched.</p>
            <a
              className="post-btn mt-5"
              href={postOnXLink}
              target="_blank"
              rel="noreferrer"
            >
              Post on X
            </a>
          </div>
        </div>
        <div className="text-center mt-5">
          <a href="https://t.me/chickenderby" target="_blank" rel="noreferrer" className="mr-3">
            <img src={IMAGES_URL.TELEGRAM} width={40} height={40} alt="" />
          </a>
          <a href="https://twitter.com/intent/user?screen_name=chickenderbycom" target="_blank" rel="noreferrer" className="mr-3">
            <img src={IMAGES_URL.TWITTER} width={40} height={40} alt="" />
          </a>
          <a href="https://discord.gg/chicken-derby" target="_blank" rel="noreferrer" className="mr-3">
            <img src={IMAGES_URL.DISCORD} width={40} height={40} alt="" />
          </a>
        </div>
      </div>

      <Confetti runConfetti={runConfetti} />
    </div>
  );
}
