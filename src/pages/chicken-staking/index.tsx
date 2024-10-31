import React from 'react';

import './styles.css';

import { Route, Routes } from 'react-router';
import { ChickenStakingHome } from './home';
import { BawkStakingTable } from './tables/table';
import { BawkStakingTable2 } from './tables/table2';

function ChickenStaking() {
  return (
    <div className="chicken-staking-container">
      <Routes>
        <Route path="/" element={<ChickenStakingHome />} />
        <Route path="/table" element={<BawkStakingTable />} />
        <Route path="/table-2" element={<BawkStakingTable2 />} />
      </Routes>
    </div>
  );
}

export default ChickenStaking;
