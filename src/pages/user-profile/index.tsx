import React, {
  useCallback, useEffect, useMemo, useState,
} from 'react';

import './styles.css';
import { PenIcon } from 'src/components/pen-icon';
import { CoopFilterModal } from 'src/modals/coopFilterModal';
import ReactSelect from 'react-select';
import { useThemeContext } from 'src/contexts/theme';
import { chickenSortList } from 'src/constant';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router';
import {
  chickensCountSelector,
  chickensReachedSelector,
  chickensSelector,
  isChickensLoadingSelector,
} from 'src/store/chicken/selector';
import { exchangeRateSelector } from 'src/store/exchange/selector';
import {
  isLoggedInSelector,
  publicUserWalletSelector,
  userWalletSelector,
} from 'src/store/userWallet/selector';
import { useTranslation } from 'react-i18next';
import useInfiniteScroll from 'src/utils/useInfiniteScroll';
import { getChickensRequest } from 'src/store/chicken/reducer';
import {
  discordLoginRequest,
  getPublicUserWalletRequest,
  getPublicUserWalletResponse,
  getUserWalletRequest,
} from 'src/store/userWallet/reducer';
import { IMAGES_URL } from 'src/constant/images';
import { formatNumber } from 'src/utils/utils';
import { ChangeUserName } from 'src/modals/changeUserName';

import Chicken from './chicken';

type QueryParams = {
  userWalletId: string;
};

function UserProfile() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { themeColors } = useThemeContext();

  const isLoadingChickens = useSelector(isChickensLoadingSelector);
  const chickens = useSelector(chickensSelector);
  const chickensCount = useSelector(chickensCountSelector);
  const isReached = useSelector(chickensReachedSelector);
  const coinRate = useSelector(exchangeRateSelector);
  const [mdlCoopStatus, setMdlCoopStatus] = useState(false);

  const isLoggedIn = useSelector(isLoggedInSelector);
  const myUserWallet = useSelector(userWalletSelector);
  const publicUserWallet = useSelector(publicUserWalletSelector);
  const { userWalletId } = useParams<QueryParams>();
  const { t, i18n } = useTranslation('translation', {
    keyPrefix: 'PAGES.MY_CHICKENS',
  });

  const [page, setPage] = useState(0);
  const [limit] = useState(8);
  const [sort, setSort] = useState({
    label: t(chickenSortList[0].label),
    value: 'name_ASC',
  });
  const [discordCode, setDiscordCode] = useState<string>();
  const [filter, setFilter] = useState<any>({});
  const [openFilter, setOpenFilter] = useState(false);

  i18n.on('languageChanged', () => {
    setSort({ label: t('A_TO_Z'), value: 'name_ASC' });
  });

  const isOwner = useMemo(() => {
    if (!isLoggedIn) {
      return false;
    }

    if (!userWalletId) {
      return true;
    }

    return userWalletId?.toLowerCase() === myUserWallet?.id?.toLowerCase();
  }, [isLoggedIn, myUserWallet, userWalletId]);

  const userWallet = useMemo(
    () => (isOwner ? myUserWallet : publicUserWallet),
    [isOwner, myUserWallet, publicUserWallet],
  );
  const selectedUserWalletId = useMemo(() => userWallet?.id, [userWallet]);

  const raceStatus = useMemo(
    () => `${userWallet?.firsts || 0}/${userWallet?.seconds || 0}/${userWallet?.thirds || 0}`,
    [userWallet],
  );
  const networthJewels = useMemo(
    () => (userWallet?.winningsJEWEL || 0) - (userWallet?.entryFees || 0) + (userWallet?.trackEarnings || 0),
    [userWallet],
  );

  const [lastElementRef] = useInfiniteScroll(() => {
    if (isLoadingChickens || isReached || isLoadingChickens) return;
    onFetchChickens(page + 1);
  }, isLoadingChickens);

  const onFetchChickens = useCallback(
    (pageNumber: number) => {
      if (!selectedUserWalletId) {
        return;
      }

      const sortValue = sort.value;
      setPage(pageNumber);

      dispatch(
        getChickensRequest({
          page: pageNumber,
          limit,
          sort: {
            field: sortValue.split('_')[0],
            order: sortValue.split('_')[1] as 'ASC',
          },
          filter: JSON.stringify({
            userWalletId: selectedUserWalletId,
            ...filter,
          }),
        }),
      );
    },
    [dispatch, limit, selectedUserWalletId, sort, filter],
  );

  useEffect(() => {
    onFetchChickens(1);
  }, [onFetchChickens]);

  useEffect(() => {
    if (isOwner) {
      dispatch(getUserWalletRequest({}));
    } else if (userWalletId) {
      dispatch(getPublicUserWalletRequest(userWalletId));
    } else {
      dispatch(getPublicUserWalletResponse(null));
    }
  }, [isOwner, userWalletId, dispatch]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const code = params.get('code');

    if (code) {
      setDiscordCode(code);
      params.delete('code');
      navigate({
        pathname: location.pathname,
        search: params.toString(),
      });
    }
  }, [location, navigate]);

  useEffect(() => {
    if (isLoggedIn && discordCode) {
      dispatch(discordLoginRequest(discordCode));
      setDiscordCode('');
    }
  }, [isLoggedIn, discordCode, dispatch]);

  const onFilter = (value, close?: boolean) => {
    setFilter(value);

    if (close) {
      setOpenFilter(false);
    }
  };

  function Earnings({
    title,
    value = 0,
    rate = 0,
    color,
    img,
  }: {
    title: string;
    value?: number;
    rate?: number;
    color?: string;
    img: any;
  }) {
    return (
      <div className="funds-details">
        <div className="detailed-info">
          <p>{title}</p>
        </div>
        <div className="race-divider" />
        <div>
          <div className="deatils-icon-div">
            <p style={{ color }}>{formatNumber(value, '0,0.00a')}</p>
            <img src={img} alt="prism" />
          </div>
          {rate > 0 && (
            <small className="usd">
              {`($${formatNumber(rate * value, '0,0.00a')})`}
            </small>
          )}
        </div>
      </div>
    );
  }

  function NetValComp({
    title,
    value,
    img,
  }: {
    title: string;
    value: string | number;
    img: any;
  }) {
    return (
      <div className="net-jewels">
        <div className="jewels-icon-val-div">
          <p className="jewels-val">{value}</p>
          <img src={img} alt="prism" />
        </div>
        <div className="jewels-text-header">{title}</div>
      </div>
    );
  }

  function RaceEnterComp({
    title,
    value,
  }: {
    title: string;
    value: string | number;
  }) {
    return (
      <div className="net-jewels">
        <div className="jewels-icon-val-div">
          <p className="jewels-val">{value}</p>
        </div>
        <div className="races-strt-text-header">{title}</div>
      </div>
    );
  }

  return (
    <div className="user-profile-wrapper">
      <div className="container">
        <div className="user-addr-wrapper">
          <div className="user-div">
            <div className="user-name-div">
              <p className="name-div">{userWallet?.username || t('NO_NAME')}</p>
              {isOwner && <PenIcon onClick={() => setMdlCoopStatus(true)} />}
            </div>
          </div>
          <div className="deatils-usd-value-div">
            <div className="race-comp-wrapper">
              <Earnings
                title="Race Winnings"
                value={userWallet?.winningsJEWEL || 0}
                img={IMAGES_URL.JEWELS}
                rate={coinRate.jewel}
              />
              <Earnings
                title="Rewards"
                value={userWallet?.bawkGifts || 0}
                img={IMAGES_URL.BAWK}
              />
              <Earnings
                title="Entry Fees"
                color="#D84F4F"
                value={userWallet?.entryFees || 0}
                img={IMAGES_URL.JEWELS}
                rate={coinRate.jewel}
              />
              <Earnings
                title="Track Earnings"
                value={userWallet?.trackEarnings || 0}
                img={IMAGES_URL.JEWELS}
                rate={coinRate.jewel}
              />
            </div>
            <div className="usd-main-div">
              {/* <div className="usd-header-div">
                <div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={currency === 'USD'}
                      onChange={() => toggleCurrency()}
                    />
                    <span className="slider round" />
                  </label>
                </div>
                <p className="usd-header-txt">Include USD Vaule</p>
              </div> */}
              {/* <div className="lifetime-div-wrapper">
                <p className="lifetime-header">Lifetime</p>
                <div className="lifetime-arrow-div">
                  <DropDownIcon size={24} color="#728EAC" />
                </div>
              </div> */}
              <div className="net-value-div">
                <NetValComp
                  value={formatNumber(networthJewels, '0,0.00a')}
                  title="Net JEWELS"
                  img={IMAGES_URL.JEWELS}
                />
                <NetValComp
                  value={formatNumber(userWallet?.bawkGifts || 0, '0,0.00a')}
                  title="Net BAWK"
                  img={IMAGES_URL.BAWK}
                />
                {/* {netValCompData.map((val) => (
                  <NetValComp data={val} />
                ))} */}
              </div>
              <div className="net-value-div">
                <RaceEnterComp value={raceStatus} title="Podiums" />
                <RaceEnterComp
                  value={userWallet?.raceEntries || 0}
                  title="Starts"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="connect-card-div">
          <div className="button-div-wrapper">
            <div className="chickens-count">
              {chickensCount}
              {' '}
              {chickensCount > 1 ? t('CHICKENS') : t('CHICKEN')}
            </div>
            <div className="a2z-filter-div">
              <ReactSelect
                styles={{
                  placeholder: (styles) => ({
                    ...styles,
                    color: themeColors.placeholder,
                  }),
                  control: (styles) => ({
                    ...styles,
                    borderColor: '#1083FF',
                    borderWidth: 1,
                    minWidth: 190,
                    marginRight: 10,
                    height: 40,
                  }),
                  option: (styles, { isFocused }) => ({
                    ...styles,
                    color: themeColors.text,
                    backgroundColor: isFocused
                      ? themeColors.select
                      : themeColors.input,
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
                }}
                value={sort}
                theme={(theme) => ({
                  ...theme,
                  colors: {
                    ...theme.colors,
                    neutral0: themeColors.input,
                  },
                })}
                options={chickenSortList.map((item) => ({
                  label: t(item.label),
                  value: item.value,
                }))}
                onChange={(value) => setSort(value)}
              />
              <button
                className="filter-btn"
                type="button"
                onClick={() => setOpenFilter(true)}
              >
                Filters
              </button>
            </div>
          </div>

          <div className="race-card-wrapper">
            {chickens.map((chicken) => (
              <Chicken key={chicken.id} chicken={chicken} />
            ))}
            <div ref={lastElementRef} />
          </div>
          {openFilter ? (
            <div>
              <CoopFilterModal
                open={openFilter}
                onClose={() => setOpenFilter(false)}
                onFilter={onFilter}
                filter={filter}
              />
            </div>
          ) : null}

          <ChangeUserName
            modalStatus={mdlCoopStatus}
            handleModalStatus={setMdlCoopStatus}
          />
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
