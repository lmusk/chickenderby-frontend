import React from 'react';

import './style.css';
import { TrailerVideo } from 'src/components/trailerVideo';
import { Link } from 'react-router-dom';

export function PreRegisterLandHome() {
  return (
    <div className="pre-registration-land-home">
      <div className="pre-registration-land-home-wrap">
        <div className="container">
          <h1 className="text-center">Pre-register for the land beta</h1>
          <TrailerVideo src="/video/land.mp4" isPreview={false} />
          <p className="text-center">Pre-register for the beta, and claim your free land plot and lootbox.</p>
        </div>
        <div className="container mt-5">
          <div className="small-container">
            <Link to="/farm" className="pre-register-btn">Pre-register</Link>
            {/* <p className="text-center mt-2">Coming soon.</p> */}
          </div>
        </div>
      </div>
    </div>
  );
}
