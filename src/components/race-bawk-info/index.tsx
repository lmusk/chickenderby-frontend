import React, { useState } from 'react';

import './styles.css';
import { formatNumber } from 'src/utils/utils';
import { IMAGES_URL } from 'src/constant/images';
import { useThemeContext } from 'src/contexts/theme';
import { CloseIcon } from '../close-icon';
import { InfoIcon } from '../info-icon';

export function RaceBawkInfo({
  race,
  position = 'top',
}: {
  race: any,
  position?: 'top' | 'bottom'
}) {
  const { themeColors } = useThemeContext();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="race-bawk-info-container">
      <InfoIcon
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(true);
        }}
        size={22}
        color={themeColors.raceText}
      />
      {isOpen && (
        <div
          className="race-bawk-info-modal-overlay"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(false);
          }}
        />
      )}
      <div className={`race-bawk-info-modal ${position} ${isOpen ? 'show' : ''}`}>
        <div className="race-bawk-info-header">
          <CloseIcon onClick={() => setIsOpen(false)} />
        </div>
        <div className="race-bawk-info-text">
          {formatNumber(race.totalBawks, '0,0.00a')}
          {' '}
          <img src={IMAGES_URL.BAWK} alt="bawk" />
          {' '}
          is split equally among all racers.
        </div>
      </div>
    </div>
  );
}
