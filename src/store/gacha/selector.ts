import { createSelector } from 'reselect';
import { RootState } from '../common/reducer';

export const selectGachaState = (rootState: RootState) => rootState.gacha;

export const trainingPartnersSelector = createSelector([selectGachaState], (state) => state.trainingPartners);
export const gachaErrorSelector = createSelector([selectGachaState], (state) => state.error);
