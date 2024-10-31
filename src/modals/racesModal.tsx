import React, {
  useCallback, useEffect, useRef, useState,
} from 'react';
import { Modal } from 'react-bootstrap';
import { IMAGES_URL } from 'src/constant/images';
import { useThemeContext } from 'src/contexts/theme';
import { useTranslation } from 'react-i18next';
// import { OpenRaces } from 'src/pages/races/openRaces';
// import { ScheduledRaces } from 'src/pages/races/scheduled';
// import Results from 'src/pages/races/results';
// import { Tournaments } from 'src/pages/races/tournaments';

export function RacesModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.RACES.INDEX' });
  const { theme } = useThemeContext();
  const navRef = useRef<any>();
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [tab, setTab] = useState('enter');

  const handleClickOutside = useCallback((event) => {
    if (!isOpenMenu) {
      return;
    }

    if (navRef.current && !navRef.current.contains(event.target)) {
      setIsOpenMenu(false);
    }
  }, [isOpenMenu]);

  const onClickTab = (value: 'enter' | 'scheduled' | 'results' | 'tournaments') => {
    setTab(value);
    setIsOpenMenu(false);
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [handleClickOutside]);

  return (
    <Modal
      dialogClassName="my-chickens-modal"
      centered
      show={open}
      size="xl"
      backdrop="static"
    >
      <Modal.Header>
        <h3 className="modal-title">Races</h3>
        <button type="button" className="close" onClick={onClose}>
          {' '}
          <img src={IMAGES_URL.CLOSEICON} alt="" />
          {' '}
        </button>
      </Modal.Header>
      <Modal.Body>
        <div className="table-box">
          <nav className={`navbar navbar-expand-sm navbar-${theme} race-menu`}>
            <button
              onClick={() => setIsOpenMenu(true)}
              className="navbar-toggler"
              type="button"
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div ref={navRef} className={`collapse navbar-collapse ${isOpenMenu ? 'open' : ''}`} id="race_menu">
              <ul className="navbar-nav navbar-left">
                <li className={`nav-item ${tab === 'enter' ? 'active' : ''}`}>
                  <a onClick={() => onClickTab('enter')}>{t('ENTER_RACE')}</a>
                </li>
                <li className={`nav-item ${tab === 'scheduled' ? 'active' : ''}`}>
                  <a onClick={() => onClickTab('scheduled')}>{t('SCHEDULED_RACES')}</a>
                </li>
                <li className={`nav-item ${tab === 'results' ? 'active' : ''}`}>
                  <a onClick={() => onClickTab('results')}>{t('RESULTS')}</a>
                </li>
                <li className={`nav-item ${tab === 'tournaments' ? 'active' : ''}`}>
                  <a onClick={() => onClickTab('tournaments')}>{t('TOURNAMENTS')}</a>
                </li>
              </ul>
            </div>
          </nav>
          {/* {tab === 'enter' && <OpenRaces />}
          {tab === 'scheduled' && <ScheduledRaces />}
          {tab === 'results' && <Results />}
          {tab === 'tournaments' && <Tournaments />} */}
        </div>
      </Modal.Body>
    </Modal>
  );
}
