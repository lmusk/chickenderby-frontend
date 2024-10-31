import React, {
  useRef,
  useCallback,
  useEffect,
  useState,
  useMemo,
} from 'react';
import {
  useDispatch,
  useSelector,
} from 'react-redux';
import moment from 'moment-timezone';
import Countdown from 'react-countdown';
import ContentLoader from 'react-content-loader';
import { useMediaQuery } from 'react-responsive';
import ReactSelect from 'react-select';

import './styles.css';

import avianLogo from 'src/assets/images/bawk-staking/avian_racing_society.png';
import blueLogo from 'src/assets/images/bawk-staking/blue_rooster_enterprise.png';
import fowlLogo from 'src/assets/images/bawk-staking/fowl_innovations.png';
import beakLogo from 'src/assets/images/bawk-staking/beak_bets_limited.png';
import goldenLogo from 'src/assets/images/bawk-staking/golden_nest_co.png';

import { isLoggedInSelector, userWalletIdSelector } from 'src/store/userWallet/selector';

import { getBawkStakingStatsRequest } from 'src/store/bawk-staking/reducer';
import { bawkStakingIsLoadingSelector, bawkStakingStatsSelector } from 'src/store/bawk-staking/selector';

import { MiniScroll } from 'src/components/mini-scroll';
import { BawkStakingCompany, BawkStakingClaim } from 'src/components/bawk-staking';
import { useThemeContext } from 'src/contexts/theme';

const allCompanies = [
  {
    id: 1,
    name: 'AVIAN RACING',
    imageUrl: avianLogo,
  },
  {
    id: 2,
    name: 'BLUE ROOSTER',
    imageUrl: blueLogo,
  },
  {
    id: 3,
    name: 'FOWL INNOVATIONS',
    imageUrl: fowlLogo,
  },
  {
    id: 4,
    name: 'BeakBets Limited',
    imageUrl: beakLogo,
  },
  {
    id: 5,
    name: 'GoldenNest & Co',
    imageUrl: goldenLogo,
  },
];

const timeString = ({ props }: { props }) => {
  let text = '';

  if (props.days) {
    text = `${props.days}d, ${props.hours}h, ${props.minutes}m`;
  } else if (props.hours) {
    text = `${props.hours}h, ${props.minutes}m`;
  } else if (props.minutes) {
    text = `${props.minutes}m, ${props.seconds}s`;
  } else {
    text = `${props.seconds}s`;
  }

  return text;
};

const seasonCountdownRenderer = ({
  props,
  season,
}) => {
  if (props.completed) {
    return (
      <>
        Staking for Epoch
        {' '}
        {season}
        {' '}
        {`${season <= 1 ? 'is' : 'are'} closed.`}
      </>
    );
  }

  const text = timeString({ props });

  // Render a countdown
  return (
    <>
      You have
      {' '}
      <b>{text}</b>
      {' '}
      to join this epoch.
    </>
  );
};

const nextSeasonCountdownRenderer = ({
  props,
  nextSeason,
}) => {
  if (props.completed) {
    return (
      <>
        Staking for Epoch
        {' '}
        {nextSeason}
        {' '}
        are opening now, please refresh.
      </>
    );
  }

  const text = timeString({ props });

  // Render a countdown
  return (
    <>
      Staking for Epoch
      {' '}
      {nextSeason}
      {' '}
      opens in
      {' '}
      <b>{text}</b>
    </>
  );
};

function BawkStaking() {
  const scrollRef = useRef<HTMLDivElement>() as React.MutableRefObject<HTMLInputElement>;
  const dispatch = useDispatch();
  const isLoggedIn = useSelector(isLoggedInSelector);
  const myUserWalletId = useSelector(userWalletIdSelector);
  const bawkStakingStats = useSelector(bawkStakingStatsSelector);
  const isStatsLoading = useSelector(bawkStakingIsLoadingSelector);
  const isMobile = useMediaQuery({ maxWidth: 576 });
  const { themeColors } = useThemeContext();
  const [selectedCompany, setSelectedCompany] = useState(allCompanies[0]);
  const nextSeasonStartAt = useMemo(() => (bawkStakingStats && moment.utc(bawkStakingStats.seasonStakeEndDate).isBefore(moment()) ? bawkStakingStats.seasonEndDate : null), [bawkStakingStats]);

  const fetchBawkStaking = useCallback(() => {
    dispatch(getBawkStakingStatsRequest());
  }, [dispatch, isLoggedIn, myUserWalletId]);

  useEffect(() => {
    fetchBawkStaking();
  }, [fetchBawkStaking]);

  const companies = useMemo(() => {
    if (!isMobile) {
      return allCompanies;
    }

    return [selectedCompany];
  }, [isMobile, selectedCompany]);

  return (
    <div className="bawk-staking-container container">
      <div className="bawk-staking-header">
        {!isStatsLoading && bawkStakingStats.seasonEndDate && (
          <>
            <div className="bawk-staking-title">
              {/* bawk staking season has 1 second overlap on contract */}
              {`Epoch ${bawkStakingStats.seasonNumber} Closes On ${moment(bawkStakingStats.seasonEndDate).subtract(1, 'second').format('DD MMM, YYYY, HH:mm')}`}
            </div>
            <div className="bawk-staking-description">
              <Countdown
                date={moment.utc(bawkStakingStats.seasonStakeEndDate).toDate()}
                renderer={(props) => seasonCountdownRenderer({ props, season: bawkStakingStats.seasonNumber })}
              />
              {nextSeasonStartAt
                && (
                  <>
                    {' '}
                    <Countdown
                      date={moment.utc(nextSeasonStartAt).toDate()}
                      renderer={(props) => nextSeasonCountdownRenderer({ props, nextSeason: bawkStakingStats.seasonNumber + 1 })}
                    />
                  </>
                )}
            </div>
          </>
        )}

        {isStatsLoading && (
          <ContentLoader viewBox="0 0 940 160" gradientRatio={1.2} backgroundColor="#162431">
            <rect x="60" y="30" rx="3" ry="3" width="820" height="40" />
            <rect x="120" y="95" rx="3" ry="3" width="700" height="20" />
            <rect x="0" y="130" rx="3" ry="3" width="940" height="20" />
          </ContentLoader>
        )}
      </div>
      <div className="scroll-wrapper">
        <MiniScroll scrollRef={scrollRef} arrowColor="white" />
      </div>

      {
        isMobile && (
          <div className="company-select-wrapper">
            <ReactSelect
              styles={{
                placeholder: (styles) => ({
                  ...styles,
                  color: themeColors.placeholder,
                }),
                control: (styles, { isFocused }) => ({
                  ...styles,
                  border: 0,
                  borderRadius: 12,
                  boxShadow: isFocused ? '0px 0px 12px 0px #459EFF8A' : 'none',
                  backgroundColor: '#162431',
                  height: 45,
                }),
                option: (styles, { isFocused }) => ({
                  ...styles,
                  color: themeColors.text,
                  backgroundColor: isFocused
                    ? themeColors.select
                    : '#162431',
                  borderRadius: 12,
                }),
                menu: (styles) => ({
                  ...styles,
                  borderRadius: 12,
                  boxShadow: '0px 0px 12px 0px #459EFF8A',
                  backgroundColor: '#162431',
                }),
                singleValue: (styles, { data }) => ({
                  ...styles,
                  color: themeColors.text,
                }),
                multiValueLabel: (styles, { data }) => ({
                  ...styles,
                  color: themeColors.textLight,
                }),
                dropdownIndicator: (styles) => ({
                  ...styles,
                  ':hover': {
                    color: themeColors.textLight,
                  },
                }),
                input: (styles) => ({
                  ...styles,
                  color: 'white',
                }),
              }}
              theme={(theme) => ({
                ...theme,
                colors: {
                  ...theme.colors,
                  neutral0: themeColors.input,
                },
              })}
              value={selectedCompany}
              options={allCompanies}
              getOptionLabel={(company) => company.name}
              getOptionValue={(company) => `${company.id}`}
              onChange={(value) => setSelectedCompany(value)}
            />
          </div>
        )
      }

      <div className="company-row" ref={scrollRef}>
        {
          companies.map((company, index) => (
            <div className="company-col" key={company.id}>
              <BawkStakingCompany
                bawkStakingCompanyId={company.id}
                imageUrl={company.imageUrl}
              />
              <BawkStakingClaim bawkStakingCompanyId={company.id} />
            </div>
          ))
        }
      </div>
    </div>
  );
}

export default BawkStaking;
