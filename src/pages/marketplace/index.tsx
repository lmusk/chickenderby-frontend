import React from 'react';
import {
  Route, Routes, Navigate,
} from 'react-router-dom';
import { Markets } from './markets';
import 'src/assets/css/marketplace.css';
import { Listing } from './listing';
// import { TradePreferences } from './tradePreferences';

export function Marketplace() {
  return (
    <div className="marketplace">
      <Routes>
        <Route path="/markets/*" element={<Markets />} />
        <Route path="/listing/*" element={<Listing />} />
        {/* <Route path={`${match.path}/preferences`} component={TradePreferences} /> */}
        {/* <Route path={`/listing/*`} element={<Listing />} /> */}
        <Route
          path="/*"
          element={<Navigate to="./markets" replace />}
        />
      </Routes>
    </div>
  );
}
