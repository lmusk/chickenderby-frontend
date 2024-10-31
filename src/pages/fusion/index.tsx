import React from 'react';
import {
  Route, Routes, Navigate,
} from 'react-router-dom';
import 'src/assets/css/marketplace.css';
import { FusionPage } from './fusionPage';

export function Fusion() {
  return (
    <Routes>
      <Route path="/" element={<FusionPage />} />
      <Route
        path="/*"
        element={<Navigate to="./" replace />}
      />
    </Routes>
  );
}
