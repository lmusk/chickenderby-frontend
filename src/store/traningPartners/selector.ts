import { createSelector } from 'reselect';
import { RootState } from '../common/reducer';

export const selectTrainingPartnersState = (rootState: RootState) => rootState.trainingPartners;
export const trainingPartnersCountSelector = createSelector([selectTrainingPartnersState], (state) => state.count);
export const trainingPartnersSelector = createSelector([selectTrainingPartnersState], (state) => state.trainingPartners);
export const trainingPartnersTotalCountSelector = createSelector([selectTrainingPartnersState], (state) => state.totalCount);

export const trainingPartnersErrorSelector = createSelector([selectTrainingPartnersState], (state) => state.error);
