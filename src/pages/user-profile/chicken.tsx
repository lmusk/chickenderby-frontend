import React from 'react';

import './styles.css';

import { getChickenName } from 'src/utils/chicken';
import { ChickenImg } from 'src/components';
import { IMAGES_URL } from 'src/constant/images';
import { lowerCase } from 'lodash';
import { ColdownTimer } from 'src/components/coldown-timer';
import { peckingOrderColors } from 'src/constant/colors';
import { Link } from 'react-router-dom';

function Chicken({ chicken }: { chicken: any }) {
  return (
    <Link className="racecard-wrapper" to={`/chicken-profile/${chicken.id}`}>
      <div className="race-card-img-div">
        <ChickenImg src={chicken.clothingImage || chicken.image} size="auto" />
      </div>
      <div className="card-details-div">
        <p
          className="card-headdr"
          dangerouslySetInnerHTML={{
            __html: getChickenName(chicken, true),
          }}
        />
        <p className="start-wps-text">
          {`${chicken.races} (${chicken.firsts}-${chicken.seconds}-${chicken.thirds})`}
          {' '}
          <span>Starts</span>
        </p>
        <div className="heritage-dev">
          <p className="heritage-text">{chicken.heritage}</p>
          <div className="percentage-div">
            {chicken.perfection}
            %
          </div>
          <p className="talent-text">{chicken.talent}</p>
        </div>
        {!!chicken.resetSituationAt && (
          <div className="card-time-div">
            <ColdownTimer date={chicken.resetSituationAt} />
            <p className="card-txt-div">and can Race</p>
          </div>
        )}
        <div className="race-banner-div">
          {chicken.situation === 'Barn' && (
            <p className="chicken-status barn">Ready To Race</p>
          )}
          {chicken.situation === 'Racing Pen' && (
            <p className="chicken-status racing-pen">In Racing Pen</p>
          )}
          {chicken.situation === 'Cooldown' && (
            <p className="chicken-status cooldown">Cooldown</p>
          )}
          <p className={`gender-text ${lowerCase(chicken.gender)}`}>
            <img
              src={
                chicken.gender === 'Hen'
                  ? IMAGES_URL.ICONS.HEN_ICON
                  : IMAGES_URL.ICONS.ROOSTER_ICON
              }
              alt="genger"
            />
            {chicken.gender}
          </p>
        </div>
        <div
          className="chicken-pecking-order"
          style={{
            backgroundColor: peckingOrderColors[chicken.peckingOrder],
          }}
        >
          {chicken.peckingOrder}
        </div>
      </div>
    </Link>
  );
}

export default Chicken;
