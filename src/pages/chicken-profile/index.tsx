import React, {
  useCallback,
  useEffect, useMemo, useState,
} from 'react';
import './styles.css';
import { getChickenRequest } from 'src/store/chicken/reducer';
import { useDispatch, useSelector } from 'react-redux';
import {
  Navigate,
  Route, Routes, useLocation, useParams,
} from 'react-router';
import { isCheckingMarketplaceAssignmentSelector } from 'src/store/marketplace/selector';
import { chickenSelector } from 'src/store/chicken/selector';
import { getChickenName } from 'src/utils/chicken';
import { formatNumber, getUserName } from 'src/utils/utils';
import { ChickenImg } from 'src/components';
import { ChickenPreview } from 'src/components/chickenPreview';
import { useChickenContext } from 'src/contexts/chicken';
import { IMAGES_URL } from 'src/constant/images';
import { lowerCase } from 'lodash';
import { peckingOrderColors } from 'src/constant/colors';
import { ColdownTimer } from 'src/components/coldown-timer';
import moment from 'moment-timezone';
import { Link } from 'react-router-dom';

import { userWalletSelector } from 'src/store/userWallet/selector';
import { ChickenSummary } from 'src/components/chicken-summary';
import { UpdateChickenName } from 'src/modals/updateChickenName';
import { PenIcon } from 'src/components/pen-icon';
import Races from './races';
import BloodLine from './bloodline';
import { ChickenStats } from './chickenStats';
import { ChickenWearables } from './chickenWearables';

function ChickenProfile() {
  const dispatch = useDispatch();
  type QuizParams = {
    chickenId: string;
  };
  const { chickenId } = useParams<QuizParams>();
  const location = useLocation();
  const { isRenderOriginalImage } = useChickenContext();
  const [pathname, setPathname] = useState('/');
  const [width, setWidth] = useState(window.innerWidth);
  const [isOpenUpdateChickenName, setIsOpenUpdateChickenName] = useState(false);
  const onResize = useCallback(() => {
    setWidth(window.innerWidth);
  }, []);

  useEffect(() => {
    window.addEventListener('resize', onResize);
    onResize();

    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, [onResize]);

  const ethChicken = useSelector(chickenSelector);
  const userWallet = useSelector(userWalletSelector);

  const isOwner = useMemo(() => userWallet?.id?.toLowerCase() === ethChicken?.userWalletId?.toLowerCase(), [userWallet, ethChicken]);
  const isCheckingMarketPlace = useSelector(
    isCheckingMarketplaceAssignmentSelector,
  );

  useEffect(() => {
    if (chickenId && !isCheckingMarketPlace) {
      dispatch(getChickenRequest({ chickenId }));
    }
  }, [dispatch, chickenId, isCheckingMarketPlace]);

  useEffect(() => {
    setPathname(location.pathname);
  }, [location]);

  function CareerSummaryComp({
    title,
    value,
    img,
  }: {
    title: string,
    value: string,
    img?: any
  }) {
    return (
      <div className="summary-comp">
        <div className="summary-comp-header">
          <p className="summary-title chicken-name-mob-class">
            {value}
          </p>
          {img && <img src={img} alt="prism" />}
        </div>
        <p className="summary-info-text-div">{title}</p>
      </div>
    );
  }

  return (
    <div className="chicken-profile-wrapper">
      {ethChicken && (
        <>
          <div
            className="chicken-profile-image-div"
            style={{
              backgroundImage: `url(${ethChicken.image})`,
            }}
          >
            <div className="container">
              <div className="chicken-profile-n-owner-div">
                <div className="chicken-img-div">
                  {isRenderOriginalImage
                    ? <ChickenImg src={ethChicken.image} size={295} />
                    : <ChickenPreview chicken={ethChicken} size={295} userWalletId={ethChicken?.userWalletId} />}
                  <div className="ready-to-race-div">
                    {ethChicken.situation === 'Barn' && (
                      <p className="title barn">Ready To Race</p>
                    )}
                    {ethChicken.situation === 'Racing Pen' && (
                      <p className="title racing-pen">In Racing Pen</p>
                    )}
                    {ethChicken.situation === 'Cooldown' && (
                      <p className="title cooldown">Cooldown</p>
                    )}

                    <div className={`gender-info-div ${lowerCase(ethChicken.gender)}`}>
                      <img
                        src={
                          ethChicken.gender === 'Hen'
                            ? IMAGES_URL.ICONS.HEN_ICON
                            : IMAGES_URL.ICONS.ROOSTER_ICON
                        }
                        alt="gender"
                      />
                      <p>{ethChicken.gender}</p>
                    </div>
                  </div>
                  <div
                    className="label-a-div"
                    style={{
                      backgroundColor: peckingOrderColors[ethChicken.peckingOrder],
                    }}
                  >
                    {ethChicken.peckingOrder}
                  </div>
                </div>
                <div className="chicken-info">
                  <div className="chicken-name-owner-div chicken-name-mob-class">
                    <div className="chicken-name-div">
                      <p className="chick-title">
                        Name
                        {isOwner && <PenIcon size={20} onClick={() => setIsOpenUpdateChickenName(true)} />}
                      </p>
                      <p
                        className="chick-number"
                        dangerouslySetInnerHTML={{
                          __html: getChickenName(ethChicken, true),
                        }}
                      />
                      <div className="chicken-clown-timer">
                        <ColdownTimer date={moment().add(ethChicken.resetSituationSeconds, 'seconds').toDate()} />
                      </div>
                    </div>
                    <div className="chicken-owner-div">
                      <p className="owner">Owner</p>
                      <Link to={`/user-profile/${ethChicken?.userWalletId}`}>{getUserName(ethChicken?.userWalletId, ethChicken?.username)}</Link>
                    </div>
                    {/* <div className="chicken-button-div">
                    <button type="button" onClick={handleShow}>
                      Buy
                      <span>0.00</span>
                      <img src={prism} alt="prism" />
                    </button>
                  </div> */}
                  </div>
                  <div className="career-summary-div chicken-name-mob-class">
                    <p className="career-summary-header">Summary</p>
                    <div className="career-card-conatiner">
                      <CareerSummaryComp title="Podiums" value={`${ethChicken.firsts}/${ethChicken.seconds}/${ethChicken.thirds}`} />
                      <CareerSummaryComp title="Earnings" value={formatNumber(ethChicken.earnings, '0,0.00a')} img={IMAGES_URL.JEWELS} />
                      <CareerSummaryComp title="Rewards" value={formatNumber(ethChicken.bawkGifts, '0,0.00a')} img={IMAGES_URL.BAWK} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="container charts-div">
            <ul className="nav nav-tabs nav-justified">
              <li className="nav-item">
                <Link className={`nav-link ${pathname.includes('/summary') ? 'active' : ''}`} to="./summary">Summary</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${pathname.includes('/charts') ? 'active' : ''}`} to="./charts">Charts</Link>
              </li>
              {isOwner && (
                <li className="nav-item">
                  <Link className={`nav-link ${pathname.includes('/wearables') ? 'active' : ''}`} to="./wearables">Wearables</Link>
                </li>
              )}
              <li className="nav-item">
                <Link className={`nav-link ${pathname.includes('/races') ? 'active' : ''}`} to="./races">Races</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${pathname.includes('/bloodline') ? 'active' : ''}`} to="./bloodline">Bloodline</Link>
              </li>
            </ul>
            <Routes>
              <Route path="/summary" element={<ChickenSummary width={width} chicken={ethChicken} />} />
              <Route path="/charts" element={<ChickenStats />} />
              {isOwner && (<Route path="/wearables/*" element={<ChickenWearables />} />)}
              <Route path="/races" element={<Races />} />
              <Route path="/bloodline" element={<BloodLine />} />
              <Route
                path="/*"
                element={<Navigate to="./summary" replace />}
              />
            </Routes>
          </div>
        </>
      )}
      <UpdateChickenName
        modalStatus={isOpenUpdateChickenName}
        handleModalStatus={(value) => setIsOpenUpdateChickenName(value)}
      />
    </div>
  );
}

export default ChickenProfile;
