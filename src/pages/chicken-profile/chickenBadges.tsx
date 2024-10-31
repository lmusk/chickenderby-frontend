import React from 'react';
import { SeasonBadges } from './seasonBadges';
import { TournamentBadges } from './tournamentBadges';

export function ChickenBadges() {
  return (
    <>
      <SeasonBadges />
      <TournamentBadges />
    </>
  );
}
