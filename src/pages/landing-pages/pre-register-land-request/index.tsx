import React, {
  useMemo, useState, useEffect,
} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useParams } from 'react-router-dom';
import ReCAPTCHA from 'react-google-recaptcha-enterprise';

import './style.css';
import { TrailerVideo } from 'src/components/trailerVideo';

import { useWalletContext } from 'src/contexts/walletProvider';
import {
  isLoggedInSelector,
} from 'src/store/userWallet/selector';
import { LoadingModal } from 'src/modals/loadingModal';
import {
  preRegisterLandStatsSelector,
  preRegisterLandStatusSelector,
  preRegisterLandValidateNameStatusSelector,
  preRegisterLandValidateEmailStatusSelector,
} from 'src/store/pre-register-land/selector';
import { AssignmentStatus } from 'src/models/assignment-status.enum';
import {
  preRegisterLandRequest,
  preRegisterLandValidateNameRequest,
  preRegisterLandValidateEmailRequest,
} from 'src/store/pre-register-land/reducer';
import { getPreRegisterLandStatsAction } from 'src/store/pre-register-land/action';
import { getUserWalletRequest } from 'src/store/userWallet/reducer';
import { IMAGES_URL } from 'src/constant/images';
import { AnimatedInput } from 'src/components/animated-input';
import { useIntersection } from 'src/utils/userIntersection';
import ContentLoader from 'react-content-loader';
import { useDebounce } from 'src/uses';
import { useThemeContext } from 'src/contexts/theme';

export function PreRegisterLandRequest() {
  const { onLogin } = useWalletContext();
  const { isIntersecting, intersectionRef } = useIntersection();

  const { theme } = useThemeContext();
  const dispatch = useDispatch();
  const isLoggedIn = useSelector(isLoggedInSelector);
  const preRegisterLandStatus = useSelector(preRegisterLandStatusSelector);
  const preRegisterLandValidateNameStatus = useSelector(preRegisterLandValidateNameStatusSelector);
  const preRegisterLandValidateEmailStatus = useSelector(preRegisterLandValidateEmailStatusSelector);
  const stats = useSelector(preRegisterLandStatsSelector);
  const { referralCode } = useParams<{ referralCode: string }>();

  const [isLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [captchaKey, setCaptchaKey] = useState<string>();
  const [isRequiredCaptchaKey, setIsRequiredCaptchaKey] = useState(false);

  const debouncedName = useDebounce(name, 1000);
  const debouncedEmail = useDebounce(email, 1000);

  const isRequestingPreRegisterLand = useMemo(() => preRegisterLandStatus === AssignmentStatus.Pending, [preRegisterLandStatus]);
  const isPreRegisterLandSuccess = useMemo(() => preRegisterLandStatus === AssignmentStatus.Success, [preRegisterLandStatus]);

  const isPreRegisterLandValidateNamePending = useMemo(() => [AssignmentStatus.Draft, AssignmentStatus.Pending].includes(preRegisterLandValidateNameStatus), [preRegisterLandValidateNameStatus]);
  const isPreRegisterLandValidateNameSuccess = useMemo(() => preRegisterLandValidateNameStatus === AssignmentStatus.Success, [preRegisterLandValidateNameStatus]);
  const isPreRegisterLandValidateNameError = useMemo(() => preRegisterLandValidateNameStatus === AssignmentStatus.Error, [preRegisterLandValidateNameStatus]);

  const isPreRegisterLandValidateEmailSuccess = useMemo(() => preRegisterLandValidateEmailStatus === AssignmentStatus.Success, [preRegisterLandValidateEmailStatus]);
  const isPreRegisterLandValidateEmailError = useMemo(() => preRegisterLandValidateEmailStatus === AssignmentStatus.Error, [preRegisterLandValidateEmailStatus]);

  const totalCount = useMemo(() => stats.totalCount, [stats]);

  const onChangeCaptch = (data) => {
    setIsRequiredCaptchaKey(false);
    setCaptchaKey(data);
  };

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

    if (isRequestingPreRegisterLand) {
      return 'Please wait...';
    }

    return '';
  }, [isLoading, isRequestingPreRegisterLand]);

  const loadingTip = useMemo(() => {
    if (isLoading) {
      return 'Tip: If MetaMask does not appear automatically,\n click on the MetaMask icon in your browser notification toolbar';
    }

    return '';
  }, [isLoading]);

  useEffect(() => {
    if (isPreRegisterLandSuccess) {
      dispatch(getUserWalletRequest({}));
      dispatch(getPreRegisterLandStatsAction());
    }
  }, [dispatch, isPreRegisterLandSuccess]);

  useEffect(() => {
    if (referralCode) {
      setReferralCode(referralCode);
    }
  }, [referralCode]);

  useEffect(() => {
    if (debouncedName) {
      dispatch(preRegisterLandValidateNameRequest({
        name: debouncedName,
      }));
    }
  }, [dispatch, debouncedName]);

  useEffect(() => {
    if (debouncedEmail) {
      dispatch(preRegisterLandValidateEmailRequest({
        email: debouncedEmail,
      }));
    }
  }, [dispatch, debouncedEmail]);

  const setReferralCode = (referralCodeString: string) => {
    localStorage.setItem('referralCode', referralCodeString);
  };

  const getReferralCode = () => localStorage.getItem('referralCode') || undefined;

  const onChangeName = (value: string) => {
    setName(value);
  };

  const onPreRegister = () => {
    if (!isLoggedIn) {
      onLogin();
      return;
    }

    if (!captchaKey) {
      setIsRequiredCaptchaKey(true);
      return;
    }

    try {
      const referralCodeString = getReferralCode();

      dispatch(preRegisterLandRequest({
        name,
        email,
        referralCode: referralCodeString,
        grecaptcha: captchaKey,
      }));
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="pre-registration-land">
      <div className="pre-registration-land-wrap" ref={intersectionRef}>
        {isIntersecting ? (
          <img src={IMAGES_URL.COIN_SALE_LOGO} alt="logo" className="mb-4 pre-registration-land-logo" />
        ) : (
          <ContentLoader className="mb-4" viewBox="0 0 300 198" width={300} gradientRatio={1.2} backgroundColor="#d6d6d6">
            <rect x="0" y="0" rx="5" ry="5" width="300" height="198" />
          </ContentLoader>
        )}
        <div className="container">
          {isIntersecting ? (
            <h1 className="text-center">Pre-registration</h1>

          ) : (
            <ContentLoader className="mb-5" viewBox="0 0 243 38" width={243} gradientRatio={1.2} backgroundColor="#d6d6d6">
              <rect x="0" y="0" rx="5" ry="5" width="243" height="38" />
            </ContentLoader>
          )}
          <TrailerVideo src="/video/land.mp4" isPreview={false} />
          <p className="text-center">Pre-register for the beta, and claim your free land plot and lootbox.</p>
        </div>
        <div className="container mt-5">
          <div className="small-container">
            <div className="pre-registration-form">
              <div className="pre-registration-bottom">
                <AnimatedInput label="Plot name" value={name} onChange={(value) => onChangeName(value)} />
                {
                  (!debouncedName || isPreRegisterLandValidateNamePending) && (
                    <p className="mb-4">Type plot name to check availability.</p>
                  )
                }
                {
                  (debouncedName && isPreRegisterLandValidateNameSuccess) && (
                    <p className="success mb-4">Perfect. This plot name is available!</p>
                  )
                }
                {
                  (debouncedName && isPreRegisterLandValidateNameError) && (
                    <p className="error mb-4">This plot name is not available.</p>
                  )
                }
                <AnimatedInput label="Email" value={email} onChange={(value) => setEmail(value)} />
                {
                  (debouncedEmail && isPreRegisterLandValidateEmailError) && (
                    <p className="error mb-4">Email is not available.</p>
                  )
                }
              </div>

              <div className="mb-3 flex flex-column items-center justify-center">
                <ReCAPTCHA
                  sitekey="6LeXS-YgAAAAAAu4EIlTF6OzNJqATT2MYw-5Ky72"
                  onChange={onChangeCaptch}
                  onErrored={() => setIsRequiredCaptchaKey(true)}
                  onExpired={() => setIsRequiredCaptchaKey(true)}
                  theme={theme}
                />
                {isRequiredCaptchaKey && <p className="captcah-error mt-2">Required recaptcha</p>}
              </div>

              <div
                className={`register-btn ${isLoggedIn && (!name || !email || !isPreRegisterLandValidateNameSuccess || !isPreRegisterLandValidateEmailSuccess) ? 'disabled' : ''}`}
                onClick={onPreRegister}
              >
                {isLoggedIn ? 'Pre-register & Secure Rewards' : 'Connect Wallet'}
              </div>
            </div>
            {
              totalCount !== null && (
                <p className="text-center mt-5">
                  <b>
                    Pre-registered players:
                    {' '}
                    <a>{totalCount}</a>
                  </b>
                </p>
              )
            }
            <img className="loot-img" src={IMAGES_URL.LOOT} alt="" />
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
        </div>
      </div>

      <LoadingModal
        open={isLoading || isRequestingPreRegisterLand}
        title={loadingTitle}
        description={loadingDescription}
        tip={loadingTip}
      />
    </div>
  );
}
