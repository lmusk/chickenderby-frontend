import React from 'react';

import './style.css';
import { IMAGES_URL } from 'src/constant/images';

export function GetYourChicken() {
  return (
    <div className="get-your-chicken">
      <div className="get-your-chicken-wrap">
        <div className="container">
          <div className="flex-column justify-center items-center mb-5">
            <img className="logo" src={IMAGES_URL.YOUR_CHICKEN_LOGO} alt="" />
            <h1 className="text-center">Get Your First Chicken</h1>
            <p className="text-center">Purchase your first chicken from Opensea to get started with Chicken Derby.</p>
            <a
              className="explore_btn"
              target="_blank"
              href="https://opensea.io/collection/chicken-derby"
              rel="noreferrer"
            >
              Explore Opensea
              <i className="fa fa-external-link ml-2" />
            </a>
          </div>
        </div>
        <div className="mb-6">
          <div className="container steps-container">
            <h1 className="text-center">How to buy</h1>
            <img className="get-your-chicken-img left" src={IMAGES_URL.GET_YOUR_CHICKEN_1} alt="" />
            <img className="get-your-chicken-img right" src={IMAGES_URL.GET_YOUR_CHICKEN_2} alt="" />
            <div className="row">
              <div className="col-lg-4 col-md-4">
                <div className="steps">
                  <div className="d-flex flex-column items-center justify-center">
                    <div className="step">
                      Step 1
                    </div>
                    <p className="sub-title text-left">
                      Make sure you have a MetaMask wallet installed on your browser or use the wallet Trust Wallet. You will be able to purchase from your desktop or mobile device. You will also need some ETH to make your purchase.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-4">
                <div className="steps">
                  <div className="d-flex flex-column items-center justify-center">
                    <div className="step">
                      Step 2
                    </div>
                    <p className="sub-title text-left">
                      Visit
                      {' '}
                      <a
                        className="link"
                        target="_blank"
                        href="https://opensea.io/collection/chicken-derby"
                        rel="noreferrer"
                      >
                        Opensea
                      </a>
                      , click “Connect” and select the chosen wallet. Now browse through all the chickens that are available to buy. Get something that is new and unraced, or go for one that has some experience.
                    </p>
                    <p className="sub-title text-left">When you see the chicken you want, click the Buy Now button. You will need to unlock ETH functionality and set a spending cap, and then just Confirm Checkout.</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-4">
                <div className="steps">
                  <div className="d-flex flex-column items-center justify-center">
                    <div className="step">
                      Step 3
                    </div>
                    <p className="sub-title text-left">
                      Your wallet provider will ask for one final confirmation, and the chicken is yours. Now come back here and enter your first race.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GetYourChicken;
