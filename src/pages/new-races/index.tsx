import React from 'react';
import {
  Route, Routes,
} from 'react-router-dom';
import './styles.css';

import { RaceFilterSection } from 'src/components/race-filter/race-filter';
import { OpenRaces } from './open-races';
import { ScheduledRaces } from './scheduled-races';
import Results from './results';
import { IncomingRaces } from './incoming-races';
import { Leaderboard } from './leaderboard';

export function Races() {
  return (
    <div className="races-container">
      <div className="container">
        <RaceFilterSection />
        <div className="race-layout">
          <Routes>
            <Route path="/enter" element={<OpenRaces />} />
            <Route path="/incoming" element={<IncomingRaces />} />
            <Route path="/scheduled" element={<ScheduledRaces />} />
            <Route path="/results" element={<Results />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
