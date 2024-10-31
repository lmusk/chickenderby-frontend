import { createSelector } from 'reselect';

import { RootState } from '../common/reducer';

export const selectChickenStakingState = (rootState: RootState) => rootState.chickenStaking;

export const chickenStakingIsLoadingSelector = createSelector([selectChickenStakingState], (state) => state.isLoading || false);
export const chickenStakingLiveSeasonSelector = createSelector([selectChickenStakingState], (state) => state.liveSeason || null);
