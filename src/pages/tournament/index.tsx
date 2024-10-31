import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { HundredKTournament } from './100kTournament';
import { AugustusAugurTournament } from './augustusAugur';
import { ChickenDerby80sMarathonTournament } from './chickenderby80sMarathon';
import { ChristmasCrackerTournament } from './christmasCracker';
import { ClansOfHogmanayTournament } from './clansOfHogmanay';
import { CreamOfTheCropTournament } from './creamOfTheCrop';
import { CutTheMustardTournament } from './cutTheMustard';
import { DailyDoubleTournament } from './dailyDouble';
import { DorkingsAndQueensTournament } from './dorkingsAndQueens';
import { EmergencyResponseTournament } from './emergencyResponse';
import { FlocksCheerleaderCharge } from './flocksCheerleaderCharge';
import { HalloweenHuntTournament } from './halloweenHunt';
import { HomeRunHittersTournament } from './homeRunHitters';
import { OktoberbestTournament } from './oktoberbest';
import { ReggaebowTournament } from './reggaebowTournament';
import { StreakingChickensTournament } from './streakingChickens';
import { StreakingChickensTwoTournament } from './streakingChickens2';
import { ThanksgivingDoubleHelpingsTournament } from './thanksgivingDoubleHelpings';
import { CharliesChallenges } from './charliesChallenges';
import { FusionFest } from './fusionFest';
import { SportsFansTournament } from './sportsFans';
import { HomeRunHittersStandardTournament } from './homeRunHittersStandard';
import { SummeryPartyTournament } from './summerPartyTournament';
import { BirthdayBash2Tournament } from './birthdayBash2';
import { CreamOfTheCropStandardTournament } from './creamOfTheCropStandard';
import { PeckingOrderTournament } from './peckingOrderTournament';
import { StreakingChickensStandardTournament } from './streakingChickensStandard';
import { TeamTournamentStandard } from './teamTournamentStandard';
import { HuntTournament } from './huntTournament';

export function Tournament() {
  return (
    <Routes>
      <Route path="/daily-double/*" element={<DailyDoubleTournament />} />
      <Route path="/augustus-augur/*" element={<AugustusAugurTournament />} />
      <Route path="/cream-of-the-crop/*" element={<CreamOfTheCropTournament />} />
      <Route path="/streaking-chickens/*" element={<StreakingChickensTournament />} />
      <Route path="/streaking-chickens-2/*" element={<StreakingChickensTwoTournament />} />
      <Route path="/streaking-chickens-3/*" element={<StreakingChickensStandardTournament url="streaking-chickens-3" />} />
      <Route path="/streaking-chickens-4/*" element={<StreakingChickensStandardTournament url="streaking-chickens-4" />} />
      <Route path="/streaking-chickens-5/*" element={<StreakingChickensStandardTournament url="streaking-chickens-5" />} />
      <Route path="/streaking-chickens-6/*" element={<StreakingChickensStandardTournament url="streaking-chickens-6" />} />
      <Route path="/oktoberbest/*" element={<OktoberbestTournament />} />
      <Route path="/home-run-hitters/*" element={<HomeRunHittersTournament />} />
      <Route path="/home-run-hitters-2/*" element={<HomeRunHittersStandardTournament url="home-run-hitters-2" />} />
      <Route path="/home-run-hitters-3/*" element={<HomeRunHittersStandardTournament url="home-run-hitters-3" />} />
      <Route path="/home-run-hitters-4/*" element={<HomeRunHittersStandardTournament url="home-run-hitters-4" />} />
      <Route path="/halloween-hunt/*" element={<HalloweenHuntTournament />} />
      <Route path="/cut-the-mustard/*" element={<CutTheMustardTournament />} />
      <Route path="/thanksgiving-double-helpings/*" element={<ThanksgivingDoubleHelpingsTournament />} />
      <Route path="/christmas-cracker/*" element={<ChristmasCrackerTournament />} />
      <Route path="/clans-of-hogmanay/*" element={<ClansOfHogmanayTournament />} />
      <Route path="/emergency-response/*" element={<EmergencyResponseTournament />} />
      <Route path="/dorkings-and-queens/*" element={<DorkingsAndQueensTournament />} />
      <Route path="/100k-tournament/*" element={<HundredKTournament />} />
      <Route path="/chickenderby-80s-marathon/*" element={<ChickenDerby80sMarathonTournament />} />
      <Route path="/flocks-cheerleader-charge/*" element={<FlocksCheerleaderCharge />} />
      <Route path="/reggaebow/*" element={<ReggaebowTournament />} />
      <Route path="/charlies-challenges/*" element={<CharliesChallenges />} />
      <Route path="/fusion-fest/*" element={<FusionFest />} />
      <Route path="/sports-fans/*" element={<SportsFansTournament />} />
      <Route path="/summer-party/*" element={<SummeryPartyTournament />} />
      <Route path="/birthday-bash-2/*" element={<BirthdayBash2Tournament />} />
      <Route path="/cream-of-the-crop-2/*" element={<CreamOfTheCropStandardTournament url="cream-of-the-crop-2" />} />
      <Route path="/cream-of-the-crop-3/*" element={<CreamOfTheCropStandardTournament url="cream-of-the-crop-3" />} />
      <Route path="/cream-of-the-crop-4/*" element={<CreamOfTheCropStandardTournament url="cream-of-the-crop-4" />} />
      <Route path="/team-tournament-3/*" element={<TeamTournamentStandard url="team-tournament-3" groups={['Bawkers', 'Gallus Gallus', 'Lucky Cluckers', 'Powered Poultry']} />} />
      <Route path="/team-tournament-4/*" element={<TeamTournamentStandard url="team-tournament-4" groups={['Clickity Chicks', 'Fastbeaks', 'Gallus Gallus', 'Henchanters']} />} />
      <Route path="/team-tournament-5/*" element={<TeamTournamentStandard url="team-tournament-5" groups={['Bawkers', 'Gallus Gallus', 'Lucky Cluckers', 'Powered Poultry']} />} />
      <Route path="/vampires-vs-werewolves/*" element={<TeamTournamentStandard url="vampires-vs-werewolves" groups={['Vampires', 'Werewolves']} />} />
      <Route path="/space-race/*" element={<PeckingOrderTournament url="space-race" />} />
      <Route path="/dance-off/*" element={<PeckingOrderTournament url="dance-off" />} />
      <Route path="/style-tournament/*" element={<PeckingOrderTournament url="style-tournament" />} />
      <Route path="/santa-strongest-elves/*" element={<PeckingOrderTournament url="santa-strongest-elves" />} />
      <Route path="/presidents-challenge/*" element={<PeckingOrderTournament url="presidents-challenge" />} />
      <Route path="/bald-chicken-hunt/*" element={<HuntTournament url="bald-chicken-hunt" />} />
    </Routes>
  );
}
