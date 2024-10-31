/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
import React, {
  useCallback,
  useEffect, useRef, useState,
} from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

import { IMAGES_URL } from 'src/constant/images';
import {
  isLoggedInSelector,
  userWalletIdSelector,
} from 'src/store/userWallet/selector';
import { useWalletContext } from 'src/contexts/walletProvider';
import { useThemeContext } from 'src/contexts/theme';

import { PricingSection } from 'src/components/pricingSection';
import gitInfo from 'src/generatedGitInfo.json';
import './style.css';

export function WorldMapHeader({
  isWideScreen,
  isLargerScreen,
  isOpenNav,
  onOpenNave,
  showText,
  onChangeLargeScreen,
  onChangeWideScreen,
}: {
  isWideScreen: boolean,
  isLargerScreen: boolean,
  showText: boolean
  isOpenNav: boolean
  onOpenNave: (value) => void;
  onChangeLargeScreen: () => void,
  onChangeWideScreen: () => void
}) {
  const isLoggedIn = useSelector(isLoggedInSelector);
  const userWalletId = useSelector(userWalletIdSelector);

  const navRef = useRef<any>();

  const { onLogin, onLogout, isReady } = useWalletContext();
  const { theme } = useThemeContext();

  const { t } = useTranslation('translation', { keyPrefix: 'PAGES.HEADER' });

  const login = () => {
    onOpenNave(false);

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
      onOpenNave(false);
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
      <div className="world-map-nav">
        <nav className={`navbar navbar-expand-xxl navbar-${theme}`}>
          <div className="world-map-nav-container">
            <button
              className="navbar-toggler"
              type="button"
              onClick={() => onOpenNave(true)}
            >
              {showText && <div className="navbar-toggler-text">Menu</div>}
              <span className="navbar-toggler-icon" />
              {!isLoggedIn && (<div className="navbar-toggler-noti" />)}
            </button>
            <div ref={navRef} className={`collapse navbar-collapse header-collapse ${isOpenNav ? 'open' : ''}`} id="navbar_menu">
              <div className="nav-header">
                <button type="button" className="close" onClick={() => onOpenNave(false)}>
                  {' '}
                  <img src={IMAGES_URL.CLOSEICON} alt="" />
                  {' '}
                </button>
              </div>
              <ul className="navbar-nav ml-auto navbar-right">
                {isLoggedIn
                  ? (
                    <>
                      <PricingSection onHide={() => onOpenNave(false)} />
                      <CopyToClipboard
                        onCopy={() => toast.success(
                          'Copied Wallet Address',
                        )}
                        text={userWalletId}
                      >
                        <div className="wallet-id">
                          <span className="ellipsis">{userWalletId}</span>
                          <span className="indent">{userWalletId}</span>
                        </div>

                      </CopyToClipboard>

                    </>
                  )
                  : (
                    <li className="nav-item">
                      <div className="save-progress">
                        <h3>Save Progress</h3>
                        <p>Connect wallet to save your progress or to log into an excising account</p>
                        <a
                          className="nav-link btn btn-login"
                          onClick={() => login()}
                        >
                          {t('CONNECT_WALLET')}
                          <div className="navbar-toggler-noti" />
                        </a>
                      </div>
                    </li>
                  )}
                <li className="nav-item">
                  <div className="size-nav">
                    <h3>
                      Game Window Size
                    </h3>
                    <div className="window-size-switch">
                      <label className="switch">
                        <input
                          type="checkbox"
                          className="switch-input"
                          checked={isLargerScreen}
                          onChange={onChangeLargeScreen}
                        />
                        <span className="switch-label" />
                        <span className="switch-handle" />
                      </label>
                      <span className="my-chicken">
                        Larger Game Screen Size
                      </span>
                    </div>
                    <div className="window-size-switch">
                      <label className="switch">
                        <input
                          type="checkbox"
                          className="switch-input"
                          checked={isWideScreen}
                          onChange={onChangeWideScreen}
                        />
                        <span className="switch-label" />
                        <span className="switch-handle" />
                      </label>
                      <span className="my-chicken">
                        Wide Game Screen
                      </span>
                    </div>
                  </div>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/bridge" onClick={() => onOpenNave(false)}>
                    Bridge Token
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/terms-of-service" onClick={() => onOpenNave(false)}>
                    Terms of Service
                  </Link>
                </li>
              </ul>
              {isLoggedIn && (
                <div
                  className="logout-btn"
                  onClick={() => onLogout()}
                >
                  Logout
                </div>
              )}
              <div className="footer-version">
                {gitInfo.gitBranch}
                {' '}
                /
                {' '}
                {gitInfo.gitCommitHash}
              </div>
            </div>
          </div>
        </nav>
      </div>
      {isOpenNav && (
        <div className="nav-bar-overlay" />
      )}
    </>
  );
}
