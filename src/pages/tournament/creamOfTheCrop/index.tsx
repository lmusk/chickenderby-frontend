import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { CreamCropRankings } from './creamCropRankings';
import { CreamMaster } from './creamCropMaster';

export function CreamOfTheCropTournament() {
  return (
    <Routes>
      <Route path="/" element={<CreamMaster />} />
      <Route path="/:group" element={<CreamCropRankings />} />
    </Routes>
  );
}
