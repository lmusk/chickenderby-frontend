import React from 'react';

import './style.css';
import { IMAGES_URL } from 'src/constant/images';

export function EarnLootBoxes() {
  const goal = 10000;
  const value = 5000;
  return (
    <div className="earn-loot-boxes flex-1">
      {/* <div className="container">
        <h1>My storage</h1>
        <div className="row">
          <div className="col-lg-4 col-md-4">
            <div className="steps">
              <div className="d-flex flex-column items-center justify-center">
                <div className="step">
                  Launch Edition Box
                </div>
                <img src={IMAGES_URL.LOOT} alt="" />
                <p className="sub-title mt-5">
                  You have: 1
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-4">
            <div className="steps">
              <div className="d-flex flex-column items-center justify-center">
                <div className="step">
                  Medium Mystery Box
                </div>
                <img src={IMAGES_URL.LOOT} alt="" />
                <p className="sub-title mt-5">
                  You have: 1
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-4">
            <div className="steps">
              <div className="d-flex flex-column items-center justify-center">
                <div className="step">
                  Large Mystery Box
                </div>
                <img src={IMAGES_URL.LOOT} alt="" />
                <p className="sub-title mt-5">
                  You have: 1
                </p>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      <div className="container">
        <h1 className="mt-5">Join the Twitter Bonanza event</h1>
        <h1>Chapter 1</h1>
        <div className="r-progress-container">
          <div className="timer">⌛Ends in 2D and 19H</div>
          <div
            style={{
              left: '20%',
            }}
            className="bubble-icon"
          >
            <img
              src={IMAGES_URL.ICONS.BUBBLE_ICON}
              alt=""
            />
            <div className="bubble-content">?</div>
          </div>
          <div
            style={{
              left: '20%',
            }}
            className="bubble-icon"
          >
            <img
              src={IMAGES_URL.ICONS.BUBBLE_ICON}
              alt=""
            />
            <div className="bubble-content">?</div>
          </div>

          <div
            style={{
              left: '40%',
            }}
            className="bubble-icon"
          >
            <img
              src={IMAGES_URL.ICONS.BUBBLE_ICON}
              alt=""
            />
            <div className="bubble-content">?</div>
          </div>
          <div
            style={{
              left: '60%',
            }}
            className="bubble-icon"
          >
            <img
              src={IMAGES_URL.ICONS.BUBBLE_ICON}
              alt=""
            />
            <div className="bubble-content">?</div>
          </div>
          <div
            style={{
              left: '80%',
            }}
            className="bubble-icon"
          >
            <img
              src={IMAGES_URL.ICONS.BUBBLE_ICON}
              alt=""
            />
            <div className="bubble-content">?</div>
          </div>
          <div
            style={{
              left: '100%',
            }}
            className="bubble-icon"
          >
            <img
              src={IMAGES_URL.ICONS.BUBBLE_ICON}
              alt=""
            />
            <div className="bubble-content">?</div>
          </div>
          <div
            className="r-progress-bar"
            style={{
              width: `${(value / goal) * 100}%`,
            }}
          >
            <div className="r-progress-bar-label-container">
              <div className="r-progress-bar-label">
                {value}
                {' '}
                /
                {' '}
                {goal}
              </div>

            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <h1 className="mt-5">Earn points by using Twitter. </h1>
        <p className="text-center">Reply, quote, or Tweet out mentioning $bawk or #chickenderby and you will automatically be awarded points! </p>
        <p className="text-center">Participate in the weekly chapter events to earn premium mystery boxes.  Achieve your personal goals, and unlock more rewards. </p>
        <div className="table-container">
          <table>
            <tr>
              <th />
              <th>Post Tweet</th>
              <th>Quoted Tweet</th>
              <th>Reply</th>
            </tr>
            <tr>
              <td>View</td>
              <td>1 point</td>
              <td>1 point</td>
              <td>1 point</td>
            </tr>
            <tr>
              <td>Like</td>
              <td>100 points</td>
              <td>100 points</td>
              <td>100 points</td>
            </tr>
            <tr>
              <td>Reply</td>
              <td>250 points</td>
              <td>250 points</td>
              <td>250 points</td>
            </tr>
            <tr>
              <td>Quote</td>
              <td>500 points</td>
              <td>500 points</td>
              <td>500 points</td>
            </tr>
            <tr>
              <td>Repost</td>
              <td>1000 points</td>
              <td>1000 points</td>
              <td>1000 points</td>
            </tr>
          </table>
        </div>
        <p className="text-center">For every joined referral, you will receive 10,000 points. </p>
        <a className="active-btn">Activate to join</a>
      </div>
    </div>
  );
}
