import React from 'react';

import './style.css';
import { Transak } from './transak';

export function Bridge() {
  return (
    <div className="bridge-eth">
      <div className="bridge-eth-wrap">
        <div className="container">
          <h1 className="text-center">Bridge your ETH</h1>
          <iframe title="bridge" src="https://umbria.network/widgetv2/?ref=RBwvzQCsWURrUeaE&route=ethmatic&asset=eth" width="100%" scrolling="no" />
        </div>
        <div className="container mt-5">
          <div className="flex-column justify-center items-center mb-5">
            <h1 className="text-center">What is bridging?</h1>
            <p className="text-center">Chicken Derby runs on WETH, also known as Wrapped Ethereum. We do this as it makes transactions faster, and cheaper with lower gas fees. You can bridge (also known as converting) your ETH into WETH, right here. You can bridge your WETH back to ETH at any time.</p>
            <p className="text-center">
              Once you have your WETH, you can immediately begin racing your chickens, and immediately receive your winnings with 0 gas fees.
            </p>
          </div>
        </div>
        <div className="mb-5">
          <div className="container steps-container">
            <h1 className="text-center">How to bridge</h1>
            <div className="row">
              <div className="col-lg-4 col-md-4">
                <div className="steps">
                  <div className="d-flex flex-column items-center justify-center">
                    <div className="step">
                      Step 1
                    </div>
                    <p className="sub-title text-left">
                      Select Bridge from Ethereum to Polygon, to convert your ETH into WETH. If it asks you to Switch Chain, do so.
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
                      Type in the amount you want to bridge, click Bridge and then Confirm.
                    </p>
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
                      Your wallet will open, and you’ll need to Confirm one last time. Congratulations, you now have your WETH.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Transak />
      </div>
    </div>
  );
}

export default Bridge;
