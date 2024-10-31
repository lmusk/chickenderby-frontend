import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { CreamCropRankings } from './creamCropRankings';
import { CreamMaster } from './creamCropMaster';

export function CreamOfTheCropStandardTournament({ url }: { url: string }) {
  return (
    <Routes>
      <Route path="/" element={<CreamMaster url={url} />} />
      <Route path="/:group" element={<CreamCropRankings url={url} />} />
    </Routes>
  );
}
