import React, {
  useEffect, useRef, useState,
} from 'react';
import './styles.css';
import { CopyIcon } from 'src/components/copy-icon';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { useThemeContext } from 'src/contexts/theme';
import { useDispatch, useSelector } from 'react-redux';
import { getChickenRacesRequest } from 'src/store/races/reducer';
import {
  chickenRacesSelector,
  isChickenRacesReachedSelector,
  isFetchingRaceSelector,
} from 'src/store/races/selector';
import moment from 'moment-timezone';
import { chickenSelector } from 'src/store/chicken/selector';
import { formatNumber, getRaceUrl } from 'src/utils/utils';
import { IMAGES_URL } from 'src/constant/images';
import { toast } from 'react-toastify';
import loader from '../../../assets/images/loader.gif';

function Races() {
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const { themeColors } = useThemeContext();
  const dispatch = useDispatch();
  const races = useSelector(chickenRacesSelector);
  const isReached = useSelector(isChickenRacesReachedSelector);
  const ethChicken = useSelector(chickenSelector);
  const isFetching = useSelector(isFetchingRaceSelector);
  const racesContainerRef = useRef(null);

  function DialyPassComponent(data: any) {
    const raceLink = getRaceUrl(data.data.id);

    return (
      <div className="daily-pass-comp">
        <div className="daily-pass-pecking-order-div">
          <div className="daily-pass-copy-div">
            <div className="chicken-copy-div">
              <p className="daily-pass-text">{data?.data?.name}</p>
              <CopyToClipboard
                onCopy={() => toast.success(`Copied link for "${data.data.name}"`)}
                text={raceLink}
              >
                <div className="copy-icon" onClick={(e) => e.stopPropagation()}>
                  <CopyIcon color={themeColors.raceText} />
                </div>
              </CopyToClipboard>
            </div>
            {data?.data?.startsAt && (
              <div className="chicken-date-time-div">
                <p>{moment(data?.data?.startsAt).format('MM/DD/YY')}</p>
                <div className="chicken-time-divider" />
                <p>{moment(data?.data?.startsAt).format('HH:mm A')}</p>
              </div>
            )}
          </div>
          <div className="chicken-pecking-div">
            <div className="pecking-text-div">
              <p>Pecking Order</p>
              <p className="chicken-A-text">{data?.data?.peckingOrder}</p>
              <div className="chicken-divider" />
            </div>
            <div className="pecking-text-div">
              <p>Terrain:</p>
              <p className="chicken-A-text">{data?.data?.terrain?.name}</p>
              <div className="chicken-divider" />
            </div>
            <div className="pecking-text-div">
              <p>Distance:</p>
              <p className="chicken-distance-div">
                {data?.data?.distance}
                m
              </p>
            </div>
          </div>
        </div>
        <div className="position-div">
          {data?.data?.status === 'finished' && (
            <>
              <p className="position_text">
                Position
                <div>{data?.data?.lanes[0]?.position}</div>
              </p>
              <p className="winnings-text mt-2">
                Winnings
                <span>
                  {formatNumber(data?.data?.lanes[0]?.raceEarnings, '0,0.00a')}
                  {' '}
                  <img
                    className="currency-symbol"
                    style={{
                      width: 20,
                    }}
                    src={IMAGES_URL.JEWELS}
                    alt=""
                  />
                </span>
              </p>
            </>
          )}
        </div>
      </div>
    );
  }
  const fetchMoreRaces = () => {
    if (!isReached) {
      dispatch(
        getChickenRacesRequest({
          page: page + 1, // Increment the page number
          limit,
          chickenId: ethChicken.id,
        }),
      );
      setPage(page + 1); // Update the page number
    }
  };

  useEffect(() => {
    const container = racesContainerRef.current;
    function handleScroll() {
      if (
        container.scrollTop + container.clientHeight
        >= container.scrollHeight - 20
      ) {
        fetchMoreRaces();
      }
    }

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [isReached, ethChicken, page]);

  useEffect(() => {
    dispatch(
      getChickenRacesRequest({
        page,
        limit,
        chickenId: ethChicken.id,
      }),
    );
  }, [ethChicken]);

  return (
    <div className="races-tab-wrapper" ref={racesContainerRef}>
      {races.map((val: any) => (
        <DialyPassComponent data={val} />
      ))}
      {!races.length && !isFetching && (
        <div className="no-race-history">
          <p>No Race History</p>
        </div>
      )}
      {isFetching && <div className="loader-div"><img src={loader} alt="loader" /></div>}
    </div>
  );
}

export default Races;
