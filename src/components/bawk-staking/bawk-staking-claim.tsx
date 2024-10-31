import React, {
  useState, useCallback, useMemo,
} from 'react';
import { components } from 'react-select';
import { AsyncPaginate } from 'react-select-async-paginate';
import { useSelector } from 'react-redux';

import { useThemeContext } from 'src/contexts/theme';
import { useBawkStakingContext } from 'src/contexts/bawk-staking';

import prism from 'src/assets/images/presale/prism.png';
import jewelAvailBig from 'src/assets/images/bawk-staking/jewels_available_big.png';
import jewelAvailSmall from 'src/assets/images/bawk-staking/jewels_available_small.png';
import { apiService } from 'src/services/apiService';
import { BawkStakingType, IBawkStakingSeason } from 'src/models';
import { truncateToDecimals } from 'src/utils/utils';
import { isLoggedInSelector } from 'src/store/userWallet/selector';

const { Option } = components;

function IconOption(props: any) {
  const {
    data: { name, amounts },
  } = props;

  return (
    // eslint-disable-next-line react/jsx-props-no-spreading
    <Option {...props}>
      <div className={`season-option ${amounts ? 'jewels-available' : ''}`}>
        <span>{name}</span>
        {
          amounts > 0 && (
            <img className="jewels-available-small" src={jewelAvailSmall} alt="jewels-available" />
          )
        }
      </div>
    </Option>
  );
}

export function BawkStakingClaim({ bawkStakingCompanyId } : { bawkStakingCompanyId: number }) {
  const isLoggedIn = useSelector(isLoggedInSelector);
  const { themeColors } = useThemeContext();
  const { onSubmit } = useBawkStakingContext();

  const [selectedSeason, setSelectedSeason] = useState<IBawkStakingSeason>(null);

  const unclaimedJewels = useMemo(() => {
    if (!isLoggedIn) {
      return '';
    }

    if (!selectedSeason?.amounts) {
      return 'You have no JEWELS to claim';
    }

    return `You have ${truncateToDecimals(selectedSeason.amounts, 6)} unclaimed JEWELS`;
  }, [selectedSeason, isLoggedIn]);

  const fetchSeasons = useCallback(async (search: string, loadedOptions: IBawkStakingSeason[], { page }: { page: number }) => {
    try {
      if (!isLoggedIn) {
        return {
          options: [],
          hasMore: false,
        };
      }

      const res = await apiService.getBawkStakingSeasons({
        page,
        limit: 10,
        filter: JSON.stringify({
          bawkStakingCompanyId,
          name: search,
        }),
      });

      const { count, rows } = res.data;
      const hasMore = loadedOptions.length < count;

      return {
        options: rows,
        hasMore,
        additional: {
          page: page + 1,
        },
      };
    } catch (err) {
      return {
        options: [],
        hasMore: false,
      };
    }
  }, [bawkStakingCompanyId, isLoggedIn]);

  const onClaim = useCallback(() => {
    if (!selectedSeason?.amounts) {
      return;
    }

    onSubmit({
      epoch: selectedSeason.epoch,
      bawkStakingCompanyId,
      type: BawkStakingType.ClaimJewel,
      amount: selectedSeason.amounts,
    });
  }, [bawkStakingCompanyId, selectedSeason, onSubmit]);

  const onChange = (value: IBawkStakingSeason) => {
    setSelectedSeason(value);
  };

  return (
    <div className="bawk-staking-claim">
      <div className="season-dropdown-wrapper">
        <div className="season-dropdown-label">
          Claim JEWELS
        </div>
        <div className="position-relative">
          <AsyncPaginate
            defaultOptions
            menuPlacement="top"
            value={selectedSeason}
            loadOptions={fetchSeasons}
            additional={{
              page: 1,
            }}
            debounceTimeout={500}
            components={{ Option: IconOption }}
            onChange={onChange}
            getOptionLabel={(season) => season.name}
            getOptionValue={(season) => `${season.epoch}`}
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
          />
          {
            selectedSeason?.amounts > 0 && (
              <img
                className="jewels-available-big"
                src={jewelAvailBig}
                alt="jewels-available"
              />
            )
          }
        </div>
      </div>

      <a
        className={`claim-btn ${(!selectedSeason?.amounts || !isLoggedIn) ? 'disabled' : ''}`}
        onClick={() => onClaim()}
      >
        <div className="claim-btn-label">
          Claim
        </div>
        <img src={prism} alt="jewel" />
      </a>

      <div className="claim-jewels-label">
        {unclaimedJewels}
      </div>
    </div>
  );
}
