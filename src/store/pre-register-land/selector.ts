import { createSelector } from 'reselect';
import { RootState } from '../common/reducer';

export const selectPreRegisterLandState = (rootState: RootState) => rootState.preRegisterLand;

export const preRegisterLandStatusSelector = createSelector([selectPreRegisterLandState], (state) => state.preRegisterLandStatus);
export const preRegisterLandValidateNameStatusSelector = createSelector([selectPreRegisterLandState], (state) => state.preRegisterLandValidateNameStatus);
export const preRegisterLandValidateEmailStatusSelector = createSelector([selectPreRegisterLandState], (state) => state.preRegisterLandValidateEmailStatus);
export const preRegisterLandStatsSelector = createSelector([selectPreRegisterLandState], (state) => state.stats);
