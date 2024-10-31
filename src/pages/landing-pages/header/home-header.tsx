/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
import React, {
  useCallback,
  useEffect, useRef, useState,
} from 'react';
import { Link } from 'react-router-dom';

import { IMAGES_URL } from 'src/constant/images';

import { useWalletContext } from 'src/contexts/walletProvider';
import { useThemeContext } from 'src/contexts/theme';
import { useLanguageContext } from 'src/contexts/language';

import Form from 'react-bootstrap/Form';
import Dropdown from 'react-bootstrap/Dropdown';
import { LANGUAGES } from 'src/constant/languages';
import { useTranslation } from 'react-i18next';
import FlagIcon from 'src/assets/i18n/FlagIcon';
import { NEED_LOCALIZATION } from 'src/utils/config';
import { PricingSection } from 'src/components/pricingSection';
import { CaretIcon } from 'src/components/caret-icon';
import { ExternalLinkIcon } from 'src/components/external-link-icon';

import './styles.css';
import { useSelector } from 'react-redux';
import { isLoggedInSelector } from 'src/store/userWallet/selector';
import { MenuIcon } from 'src/components/menu-icon';
import { MenuCloseIcon } from 'src/components/menu-close-icon';

export function HomeHeader() {
  const navRef = useRef<any>();
  const [isOpenNav, setIsOpenNav] = useState(false);
  const isLoggedIn = useSelector(isLoggedInSelector);

  const { onLogin, isReady } = useWalletContext();
  const { theme, themeColors } = useThemeContext();
  const { lang, onSetLanguage } = useLanguageContext();

  const [toggleContents, setToggleContents] = useState(null);
  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.HEADER' });

  useEffect(() => {
    if (!lang) return;
    let language = LANGUAGES.find(({ code }) => lang === code);
    if (!language) language = { code: 'en', title: 'English', flag: 'us' };
    setToggleContents(
      <>
        <FlagIcon code={language.flag} />
      </>,
    );
  }, [lang]);

  const login = () => {
    setIsOpenNav(false);

    if (!isReady) {
      return;
    }

    onLogin();
  };

  const handleClickOutside = useCallback((event) => {
    if (!isOpenNav) {
      return;
    }

    if (navRef.current && !navRef.current.contains(event.target)) {
      setIsOpenNav(false);
    }
  }, [isOpenNav]);

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [handleClickOutside]);

  return (
    <>
      <nav className={`navbar navbar-expand-xl navbar-${theme} mynav ${isLoggedIn ? 'loggedin' : ''}`}>
        <div className="container">
          <Link to="/" className="navbar-brand">
            <img src={IMAGES_URL.LOGO} className="logo" alt="" width={141} height={52} />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setIsOpenNav(true)}
          >
            {isOpenNav ? <MenuCloseIcon color="#728EAC" /> : <MenuIcon color="#728EAC" />}
          </button>
          <div ref={navRef} className={`collapse navbar-collapse header-collapse ${isOpenNav ? 'open' : ''} header-collapse-center`} id="navbar_menu">
            <ul className="navbar-nav navbar-right">
              <li className="nav-item dropdown">
                <a className="nav-link" href="#about" onClick={() => setIsOpenNav(false)}>About</a>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link" href="#tokenomics" onClick={() => setIsOpenNav(false)}>Tokenomics</a>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link" href="#how-to-buy" onClick={() => setIsOpenNav(false)}>How to buy</a>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link" href="#faq" onClick={() => setIsOpenNav(false)}>FAQ</a>
              </li>
              <li className="nav-item dropdown">
                <Link className="nav-link" to="/races/enter" onClick={() => setIsOpenNav(false)}>Racing</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
