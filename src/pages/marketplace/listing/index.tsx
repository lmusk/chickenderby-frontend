import React from 'react';
import {
  Route, Routes, Navigate,
} from 'react-router-dom';
import { ChickenListing } from './chicken';

export function Listing() {
  return (
    <Routes>
      <Route path="/chicken/:chickenId" element={<ChickenListing />} />
      <Route
        path="/*"
        element={<Navigate to="./" replace />}
      />
    </Routes>
  );
}
